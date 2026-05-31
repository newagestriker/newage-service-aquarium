import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { ChatService } from './chat.service';

@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post('send')
  async sendMessage(@Body() body: { message: string; userId: string }) {
    return this.chatService.sendMessage(body.message, body.userId);
  }

  @Get('history/:userId')
  async getChatHistory(@Param('userId') userId: string) {
    return this.chatService.getChatHistory(userId);
  }
}