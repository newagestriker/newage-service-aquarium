/**
 * Demo script to show how the chat module works
 * 
 * This script demonstrates the functionality of the chat service
 */

import { ChatService } from './chat.service';
import { SessionManager } from './session-manager.service';

// Create a simple demo
async function demo() {
  console.log('Chat Module Demo');
  console.log('=================');
  
  // Create a chat service instance
  const sessionManager = new SessionManager();
  const chatService = new ChatService(sessionManager);
  
  console.log('Chat service created successfully');
  console.log('The chat service is ready to make GraphQL queries to the server');
  console.log('It can send messages and retrieve chat history');
  
  console.log('\nTo use this service:');
  console.log('1. Set SERVER_URL environment variable to point to your GraphQL server');
  console.log('2. Call sendMessage() to send messages');
  console.log('3. Call getChatHistory() to retrieve chat history');
}

demo().catch(console.error);