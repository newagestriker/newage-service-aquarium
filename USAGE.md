# Usage Instructions

## Running the Application

To start the application in development mode:

```bash
npm run start:dev
```

This will start the NestJS application on port 3000 (or the port specified in the environment variable).

## Testing the Chat Module

### Using GraphQL Playground

1. Open your browser and navigate to `http://localhost:3000/graphql`
2. Use the GraphQL Playground to test the following queries and mutations:

#### Query Chat History
```graphql
query GetChatHistory($userId: String!) {
  chatHistory(userId: $userId)
}
```

#### Send a Message
```graphql
mutation SendMessage($message: String!, $userId: String!) {
  sendMessage(message: $message, userId: $userId)
}
```

### Using REST Endpoints

#### Send a Message
```bash
curl -X POST http://localhost:3000/chat/send \
  -H "Content-Type: application/json" \
  -d '{"message":"Hello!", "userId":"user123"}'
```

#### Get Chat History
```bash
curl -X GET http://localhost:3000/chat/history/user123
```

## Environment Variables

Set the `SERVER_URL` environment variable to point to your GraphQL server:

```bash
export SERVER_URL=http://localhost:3000
```

If not set, it defaults to `http://localhost:3000`.

## Running Tests

To run all tests:

```bash
npm run test
```

To run tests with coverage:

```bash
npm run test:cov
```

To run e2e tests:

```bash
npm run test:e2e
```

## Demo Script

To run the demo script:

```bash
npm run demo
```

This will show how to use the chat service.