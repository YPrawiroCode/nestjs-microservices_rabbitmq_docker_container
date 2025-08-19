import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import {
  Ctx,
  EventPattern,
  MessagePattern,
  Payload,
  RmqContext,
} from '@nestjs/microservices';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @EventPattern('task_created')
  async handleTaskCreated(@Payload() data: Record<string, any>) {
    console.log(`📩 Received "task_created" event: ${JSON.stringify(data)}`);

    // Call business logic in service
    await this.appService.handleTaskCreated(data);

    console.log(`✅ Task processed successfully: ${data.id}`);
  }

  @MessagePattern('task_request')
  handleTask(@Payload() data: any) {
    console.log('📩 microservice-b received:', data);

    // Simulate processing
    return { status: 'done', taskId: data.id, received: data };
  }
}
