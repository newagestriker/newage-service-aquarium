import { Resolver, Query, Mutation, Args, ObjectType, Field } from '@nestjs/graphql';
import { ChatService, ChatMessage } from './chat.service';
import { SessionManager } from './session-manager.service';

@ObjectType()
class ChatMessageType {
  @Field()
  role!: 'user' | 'assistant';

  @Field()
  content!: string;
}

@Resolver()
export class ChatResolver {
  constructor(
    private readonly chatService: ChatService,
    private readonly sessionManager: SessionManager,
  ) {}

  @Query(() => [String])
  async getChatHistory(
    @Args('userId') userId: string,
  ) {
    const threadId = this.sessionManager.getThreadId(userId);
    const history = await this.chatService.getChatHistory(threadId);
    return history.map((msg) => msg.content);
  }

  @Query(() => String)
  async getAIResponse(
    @Args('prompt') prompt: string,
  ) {
    return `AI response to: ${prompt}`;
  }

  @Query(() => [ChatMessageType])
  async getThreadHistory(
    @Args('threadId') threadId: string,
  ) {
    return this.chatService.getChatHistory(threadId);
  }

  @Query(() => [String])
  async getThreads() {
    return this.chatService.getThreads();
  }

  @Mutation(() => String)
  async sendMessage(
    @Args('message') message: string,
    @Args('userId') userId: string,
  ) {
    return this.chatService.sendMessage(message, userId);
  }

  @Mutation(() => String)
  async clearHistory(
    @Args('userId') userId: string,
  ) {
    return this.chatService.clearHistory(userId);
  }
}