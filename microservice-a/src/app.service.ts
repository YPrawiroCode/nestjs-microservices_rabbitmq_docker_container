import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';

@Injectable()
export class AppService {
  constructor(
    @Inject('TASK_SERVICE') private readonly client: ClientProxy, // <-- use the token
  ) {}

  sendTask() {
    this.client.emit('task_created', { id: 1, title: 'Test Task' });
    return 'Task sent to queue!';
  }

  getHello(): string {
    return 'Hello World!';
  }
}
