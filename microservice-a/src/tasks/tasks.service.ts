import { Injectable, Inject, OnModuleInit } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { lastValueFrom, timeout, retry } from 'rxjs';

@Injectable()
export class TasksService implements OnModuleInit {
  private queue: any[] = [];
  private processing = false;

  constructor(@Inject('TASK_SERVICE') private readonly client: ClientProxy) {}

  onModuleInit() {
    this.startWorker();
  }

  enqueue(task: any) {
    this.queue.push(task);
    return { status: 'queued', task };
  }

  private startWorker() {
    setInterval(async () => {
      if (this.processing || this.queue.length === 0) return;

      this.processing = true;
      const job = this.queue.shift();
      try {
        console.log('📤 Sending job to microservice-b:', job);

        // fire and forget with timeout + retries
        await lastValueFrom(
          this.client.send('task_request', job).pipe(
            timeout(5000), // fail if no response in 5s
            retry(2), // retry up to 2 times
          ),
        );

        console.log('✅ Processed job:', job);
      } catch (err) {
        console.error('❌ Job failed:', job, err.message);
        // optionally requeue if you want retry later:
        // this.queue.unshift(job);
      } finally {
        this.processing = false;
      }
    }, 2000); // 2s interval
  }
}
