import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  // Create the HTTP app (for external requests)
  const app = await NestFactory.create(AppModule);

  // Connect the RabbitMQ microservice
  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.RMQ,
    options: {
      urls: ['amqp://admin:admin@rabbitmq:5672'],
      // urls: ['amqp://admin:admin@localhost:5672'],
      queue: 'tasks_queue',
      queueOptions: { durable: true, exclusive: false, autoDelete: false },
    },
  });

  // Start both HTTP + RMQ listener
  await app.startAllMicroservices();
  await app.listen(3001);

  console.log('🚀 Microservice B running on http://localhost:3001');
  console.log('📡 Microservice B connected to RabbitMQ queue: tasks_queue');
}
bootstrap();
