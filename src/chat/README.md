# Chat Module

This module provides chat functionality with GraphQL API endpoints for sending messages and retrieving chat history.

## Features

- Send messages to the server
- Retrieve chat history for a user
- GraphQL API endpoints
- REST API endpoints for testing

## GraphQL Endpoints

### Queries
- `chatHistory(userId: String!)` - Get chat history for a user

### Mutations
- `sendMessage(message: String!, userId: String!)` - Send a message

## REST Endpoints

### POST `/chat/send`
Send a message:
```json
{
  "message": "Hello!",
  "userId": "user123"
}
```

### GET `/chat/history/:userId`
Get chat history for a user:
```
GET /chat/history/user123
```

## Usage

The module automatically integrates with the main application and provides both GraphQL and REST endpoints for chat functionality.