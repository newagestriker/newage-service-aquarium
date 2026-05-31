import { Injectable } from '@nestjs/common';

@Injectable()
export class SessionManager {
  // Thread IDs are now managed by LangGraph checkpointer (SQLite).
  // This service simply maps userId -> thread_id for session tracking.
  private sessions: Map<string, string> = new Map();

  /**
   * Get the thread_id for a user, creating one if it doesn't exist.
   */
  getThreadId(userId: string): string {
    if (!this.sessions.has(userId)) {
      this.sessions.set(userId, `session_${userId}_${Date.now()}`);
    }
    return this.sessions.get(userId)!;
  }

  /**
   * Set a specific thread_id for a user.
   */
  setSession(userId: string, threadId: string): void {
    this.sessions.set(userId, threadId);
  }

  /**
   * Clear the session mapping for a user.
   */
  clearSession(userId: string): void {
    this.sessions.delete(userId);
  }

  /**
   * Get all active session IDs.
   */
  getActiveSessions(): string[] {
    return Array.from(this.sessions.keys());
  }
}
