# Newage Service Aquarium

This is a NestJS application for the aquarium service with chat functionality.

## Project Structure

```
src/
├── app.module.ts          # Main application module
├── main.ts                # Application entry point
├── chat/                  # Chat module
│   ├── chat.module.ts     # Chat module definition
│   ├── chat.service.ts    # Chat service with GraphQL client
│   ├── chat.resolver.ts   # GraphQL resolvers
│   ├── chat.controller.ts # REST controllers
│   ├── schema.gql         # GraphQL schema
│   ├── chat.example.ts    # Example usage
│   ├── chat.service.spec.ts # Tests for chat service
│   └── chat.controller.spec.ts # Tests for chat controller
└── fish-extraction/       # Fish extraction module (existing)
```

## Features

- GraphQL API endpoints for chat functionality
- REST API endpoints for testing
- Integration with the existing fish extraction module
- Type-safe GraphQL queries using NestJS GraphQL module

## Getting Started

1. Install dependencies:
   ```
   npm install
   ```

2. Run the application:
   ```
   npm run start:dev
   ```

3. Access the GraphQL endpoint at:
   ```
   http://localhost:3000/graphql
   ```

## Chat Module Endpoints

### GraphQL Queries
- `chatHistory(userId: String!)` - Get chat history for a user

### GraphQL Mutations
- `sendMessage(message: String!, userId: String!)` - Send a message

### REST Endpoints
- `POST /chat/send` - Send a message
- `GET /chat/history/:userId` - Get chat history

## Environment Variables

Set the `SERVER_URL` environment variable to point to your GraphQL server:
```
SERVER_URL=http://localhost:3000
```

If not set, it defaults to `http://localhost:3000`.

## Testing

Run tests with:
```
npm run test
```

Run e2e tests with:
```
npm run test:e2e
```