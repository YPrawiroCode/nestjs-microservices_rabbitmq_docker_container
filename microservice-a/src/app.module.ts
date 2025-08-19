import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { TasksModule } from './tasks/tasks.module';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'TASK_SERVICE',
        transport: Transport.RMQ,
        options: {
          urls: ['amqp://admin:admin@rabbitmq:5672'],
          // urls: ['amqp://admin:admin@localhost:5672'],
          queue: 'tasks_queue',
          queueOptions: {
            durable: true,
            exclusive: false,
            autoDelete: false,
          },
        },
      },
    ]),
    TasksModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
