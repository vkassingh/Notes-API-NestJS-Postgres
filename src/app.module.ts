import * as dotenv from 'dotenv';
dotenv.config();
import { Module, Logger, OnModuleInit } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NotesModule } from './notes/notes.module';

import { AppController } from './app.controller';
import { AppService } from './app.service';


@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.POSTGRES_HOST!,
      port: parseInt(process.env.POSTGRES_PORT!, 10),
      username: process.env.POSTGRES_USER!,
      password: process.env.POSTGRES_PASSWORD!,
      database: process.env.POSTGRES_DB!,
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true,
    }), NotesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})

export class AppModule implements OnModuleInit {
  private readonly logger = new Logger(AppModule.name);

  async onModuleInit() {
    try {
      // The database connection is handled by TypeOrmModule.
      // If the application successfully starts without an error, the connection is active.
      this.logger.log('Database connection successful! 🎉');
    } catch (error) {
      this.logger.error('Database connection failed! 😥', error.stack);
    }
  }
}