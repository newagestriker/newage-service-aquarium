/**
 * GraphQL queries for the chat module
 */

export const CHAT_QUERIES = {
  sendMessage: `
    mutation SendMessage($message: String!, $userId: String!) {
      sendMessage(message: $message, userId: $userId)
    }
  `,
  
  getChatHistory: `
    query GetChatHistory($userId: String!) {
      chatHistory(userId: $userId)
    }
  `
};