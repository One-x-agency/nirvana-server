# nirvana-server

**Type:** Backend API server

## Tech stack

- TypeScript
- AWS S3
- Axios
- bcrypt
- Express
- Firebase Admin
- JWT auth
- Multer uploads
- node-cron jobs
- Nodemailer
- PostgreSQL (pg)
- Razorpay payments
- Sharp images
- Socket.IO
- Winston logging
- Zod validation
- dbmate migrations
- Docker

## Project structure

```
db/
docker-build.sh
docker-compose.prod.yml
docker-compose.yml
Dockerfile
eslint.config.mjs
js-scripts/
LICENSE
package-lock.json
package.json
postman/
README.md
src/
tsconfig.json
```

## Getting started

```bash
npm install
npm test
npm run dev
npm start
npm run build
npm run lint
```

## Environment variables

Create a `.env` file (never commit it). Variables from `.env.example`:

- `NODE_ENV`
- `SERVICE_NAME`
- `SERVER_PORT`
- `JWT_SECRET`
- `DB_HOST`
- `DB_PORT`
- `DB_NAME`
- `DB_USER`
- `DB_PASSWORD`
- `DB_SSL_MODE`
- `CONSOLE_LOG_LEVEL`
- `FILE_LOG_LEVEL`
- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_USER`
- `SMTP_PASSWORD`
- `RAZORPAY_KEY_ID`
- `RAZORPAY_KEY_SECRET`
- `RAZORPAY_WEBHOOK_SECRET`
- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`
- `AWS_REGION`
- `AWS_S3_BUCKET`
- `AWS_S3_BACKUP_BUCKET`
- `DATABASE_URL`

## License

Proprietary. Copyright (c) 2026 One-x-agency. All rights reserved. See [LICENSE](LICENSE).
