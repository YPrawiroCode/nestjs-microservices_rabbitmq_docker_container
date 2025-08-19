import { Controller, Post, Body, Get } from '@nestjs/common';
import { TasksService } from './tasks.service';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  create(@Body() body: any) {
    return this.tasksService.enqueue(body); // responds immediately
  }

  @Get('status')
  status() {
    return { queueLength: this.tasksService['queue'].length };
  }
}
