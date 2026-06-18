import { Resolver, Query, Mutation, Args, ObjectType, Field } from '@nestjs/graphql';
import { ChatService } from './chat.service';
import { SessionManager } from './session-manager.service';

@ObjectType()
class ChatMessageType {
  @Field()
  role!: 'user' | 'assistant';

  @Field()
  content!: string;

  @Field()
  timestamp!: string;

  @Field()
  id!: string;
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

  @Mutation(() => ChatMessageType)
  async sendMessage(
    @Args('message') message: string,
    @Args('userId') userId: string,
    @Args('timestamp') timestamp: string,
  ) {
    return this.chatService.sendMessage(message, userId, timestamp);
  }

  @Mutation(() => String)
  async clearHistory(
    @Args('userId') userId: string,
  ) {
    return this.chatService.clearHistory(userId);
  }

  @Mutation(() => String)
  async clearThreadHistory(
    @Args('threadId') threadId: string,
  ) {
    const result = await this.chatService.clearThreadHistory(threadId);
    return result.threadId;
  }

  @Mutation(() => [String])
  async clearAllHistory() {
    const result = await this.chatService.clearAllHistory();
    return result.threadIds;
  }
}