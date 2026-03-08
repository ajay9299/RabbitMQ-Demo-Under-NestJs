import { Module } from '@nestjs/common';
import { OrderService } from './order.service';
import { OrderController } from './order.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order } from './order.entity';
import { RabbitModule } from 'src/rabbit/rabbit.module';

@Module({
  imports: [TypeOrmModule.forFeature([Order]), RabbitModule],
  providers: [OrderService],
  controllers: [OrderController]
})
export class OrderModule {}
