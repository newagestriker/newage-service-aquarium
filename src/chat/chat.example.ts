/**
 * Example usage of the chat module
 * 
 * This file demonstrates how to use the chat functionality
 */

// Example of sending a message
/*
const message = await chatService.sendMessage("Hello there!", "user123");
console.log(message); // Should return: "Message "Hello there!" sent by user user123"

// Example of getting chat history
const history = await chatService.getChatHistory("user123");
console.log(history); // Should return: ["Mock chat history for user user123"]
*/

// For actual GraphQL queries, you would use the queries defined in chat.queries.ts:
/*
// Query
query GetChatHistory($userId: String!) {
  chatHistory(userId: $userId)
}

// Mutation
mutation SendMessage($message: String!, $userId: String!) {
  sendMessage(message: $message, userId: $userId)
}
*/