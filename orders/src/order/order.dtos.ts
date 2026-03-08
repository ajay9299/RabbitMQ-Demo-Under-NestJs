import { IsNotEmpty, isNumber, IsNumber } from "class-validator";


export class CreateOrderDto {

    @IsNotEmpty()
    bookId: string;
    
    @IsNotEmpty()
    customerId: string;

    @IsNotEmpty()
    @IsNumber()
    quantity: number;
    
    @IsNotEmpty()
    @IsNumber()
    totalPrice: number;

}