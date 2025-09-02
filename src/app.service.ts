import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Postgres NestJS API is running. You can test at http://localhost:3003/notes';
  }
}
