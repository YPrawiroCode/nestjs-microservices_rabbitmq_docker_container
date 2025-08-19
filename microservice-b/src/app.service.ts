import { Injectable } from '@nestjs/common';
import { EventPattern } from '@nestjs/microservices';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  @EventPattern('task_created')
  handleTaskCreated(data: any) {
    console.log('📩 Task received:', data);
  }
}
