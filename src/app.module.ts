import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { FishExtractionModule } from './fish-extraction/fish-extraction.module';
import { ChatModule } from './chat/chat.module';

@Module({
  imports: [FishExtractionModule, ChatModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
