import {
  Controller,
  Post,
  Body,
  Inject,
  NotFoundException,
  BadRequestException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { OrderService } from './order.service';
import { ClientProxy } from '@nestjs/microservices';
import { CreateOrderDto } from './order.dtos';
import axios from 'axios';

const GET_CUSTOMER = 'getCustomer';
const GET_BOOK = 'getBook';
const IS_BOOK_IN_STOCK = 'isBookInStock';
const DECREASE_STOCK = 'DecreaseStock';

@Controller('order')
export class OrderController {
  constructor(
    private readonly orderService: OrderService,
    @Inject('BOOK_SERVICE') private readonly bookClient: ClientProxy,
    @Inject('CUSTOMER_SERVICE') private readonly customerClient: ClientProxy,
  ) {}

  @Post('/')
  async createOrder(@Body() createOrderDto: CreateOrderDto) {
    const { bookId, customerId, quantity } = createOrderDto;

    let customer, book;
    try {
      customer = await this.customerClient
        .send(GET_CUSTOMER, { customerId })
        .toPromise();
      book = await this.bookClient.send(GET_BOOK, { bookId }).toPromise();
    } catch (error) {
      throw new ServiceUnavailableException(
        'Service unavailable, please try again later',
      );
    }

    if (!customer) throw new NotFoundException('Customer not found');
    if (!book) throw new NotFoundException('Book not found');

    const isBookInStock = await this.bookClient
      .send(IS_BOOK_IN_STOCK, { bookId, quantity })
      .toPromise();
    if (!isBookInStock)
      throw new BadRequestException('Not enough books in stock');

    const order = await this.orderService.createOrder(createOrderDto);
    this.bookClient.emit(DECREASE_STOCK, { bookId, quantity });

    return order;
  }

}
