## Request Flow

Incoming Request
|
v
Logging (Morgan)
|
v
JSON Parser
|
v
Security (Helmet, CORS, Rate Limit)
|
v
Sanitization (XSS, HPP, body limits)
|
v
Route matched
|
v
Validation (Zod)
|
v
Auth (JWT)
|
v
Controller
|
v
Service / DB
|
v
THROW ERROR
|
v
Global Error Handler (Pino logs it)
|
v
JSON Response

npx prisma migrate dev --name your_migration_name
