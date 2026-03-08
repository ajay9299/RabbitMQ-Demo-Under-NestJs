import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  app.useGlobalPipes(new ValidationPipe())
  await app.listen(process.env.PORT ?? 3002);

  const RABBITMQ_URL = process.env.RABBITMQ_URL ?? 'amqp://user:password@localhost:5672';

  const micoservice = app.connectMicroservice<MicroserviceOptions>({
    transport:Transport.RMQ,
    options: {
      urls: [RABBITMQ_URL],
      queue: 'order_queue',
      queueOptions: { durable: false },
    },
  })

  await micoservice.listen();
}
bootstrap();
