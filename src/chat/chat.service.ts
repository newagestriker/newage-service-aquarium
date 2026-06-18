import { Injectable } from '@nestjs/common';
import * as crypto from 'crypto';
import axios from 'axios';
import { SessionManager } from './session-manager.service';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  id: string;
}

@Injectable()
export class ChatService {
  private readonly serverUrl = process.env.SERVER_URL || 'http://localhost:8000';

  constructor(private readonly sessionManager: SessionManager) {}

  async sendMessage(message: string, userId: string, timestamp: string): Promise<ChatMessage> {
    try {
      const threadId = this.sessionManager.getThreadId(userId);
      const id = crypto.randomUUID();

      const response = await axios.post(
        `${this.serverUrl}/api/query`,
        {
          query: message,
          thread_id: threadId,
          id: id,
        },
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      return response.data;
    } catch (error) {
      console.error('Error sending message:', error);
      throw new Error('Failed to send message');
    }
  }

  async getChatHistory(threadId: string): Promise<ChatMessage[]> {
    try {
      const response = await axios.get(
        `${this.serverUrl}/api/history/${threadId}`,
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      return response.data.messages;
    } catch (error) {
      console.error('Error fetching history:', error);
      return [];
    }
  }

  async getThreads(): Promise<string[]> {
    try {
      const response = await axios.get(
        `${this.serverUrl}/api/threads`,
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      return response.data.thread_ids;
    } catch (error) {
      console.error('Error fetching threads:', error);
      return [];
    }
  }

  async createThread(): Promise<string> {
    try {
      const response = await axios.post(
        `${this.serverUrl}/api/threads`,
        {},
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      return response.data.thread_id;
    } catch (error) {
      console.error('Error creating thread:', error);
      throw new Error('Failed to create thread');
    }
  }

  async clearHistory(userId: string): Promise<string> {
    const newThreadId = await this.createThread();
    this.sessionManager.setSession(userId, newThreadId);
    return newThreadId;
  }

  async clearThreadHistory(threadId: string): Promise<{ threadId: string; cleared: boolean }> {
    try {
      const response = await axios.delete(
        `${this.serverUrl}/api/history/${threadId}`,
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      return response.data;
    } catch (error) {
      console.error('Error clearing thread history:', error);
      throw new Error('Failed to clear thread history');
    }
  }

  async clearAllHistory(): Promise<{ cleared: boolean; threadIds: string[] }> {
    try {
      const response = await axios.delete(
        `${this.serverUrl}/api/history`,
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      return response.data;
    } catch (error) {
      console.error('Error clearing all history:', error);
      throw new Error('Failed to clear all history');
    }
  }
}