# Server Clean Architecture Flow

## Layers

- `domain/`: entities, errors, value objects. Không phụ thuộc framework.
- `application/`: use cases + ports (repository interface) + DTO.
- `interface-adapters/`: HTTP controllers, routes, validators (Hono/Zod).
- `infrastructure/`: implementation của port (in-memory repository).
- `index.ts`: composition root — wire dependencies và start server.

## Request flow

1. Client gọi `GET /` hoặc `GET /:id` (hoặc `POST /`).
2. Hono route (`interface-adapters/http/routes/sessions.ts`) dispatch tới controller.
3. Controller validate/parse input, gọi use case.
4. Use case gọi port `SessionRepository` (interface).
5. Infrastructure implementation (`InMemorySessionRepository`) trả dữ liệu.
6. Use case map entity → DTO, controller trả JSON.

## Dependency rule

Dependencies chỉ trỏ vào trong: `interface-adapters → application → domain`. Infrastructure implement port và được inject ở composition root.

## Wiring (index.ts)

```ts
const repo = new InMemorySessionRepository();
const controller = new SessionController(
  new GetSession(repo),
  new CreateSessionUseCase(repo),
  new ListSessions(repo),
);
app.route("/", createSessionRoutes(controller));
```
