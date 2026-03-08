import { Module } from '@nestjs/common';
import { CustomerService } from './customer.service';
import { CustomerController } from './customer.controller';
import { Customer } from './customer.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RabbitModule } from 'src/rabbit/rabbit.module';

@Module({
  imports: [TypeOrmModule.forFeature([Customer]), RabbitModule],
  providers: [CustomerService],
  controllers: [CustomerController]
})
export class CustomerModule {}
