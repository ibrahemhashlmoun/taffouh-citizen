# Taffouh Citizen

A website for municipal service requests and problem reports in Taffouh.

- **Citizen:** views services, submits requests and reports, and follows their status.
- **Employee:** reviews the cases, changes their status, and adds notes.

## Technologies

HTML, CSS, JavaScript, NestJS, TypeORM, PostgreSQL, Docker

## Run the project

1. Install Docker Desktop and open it.
2. Copy `.env.example` to `.env`:

   ```
   copy .env.example .env
   ```

3. Start the project:

   ```
   docker compose up --build
   ```

4. Open http://localhost:8080

To log in as an employee, use `EMPLOYEE_EMAIL` and `EMPLOYEE_PASSWORD` from the `.env` file.
To log in as a citizen, create an account from the Register page.

API documentation (Swagger): http://localhost:8080/api/docs

To stop the project: `docker compose down`

## Run the tests

```
docker compose up -d db
cd backend
npm install
npm run test:unit
npm run test:integration
```

## Folders

| Folder | Content |
|---|---|
| `backend` | REST API (NestJS) and tests |
| `frontend` | Web pages |
| `database` | How the database is created |
| `docs` | Project document |

Live site: https://taffouh-frontend.onrender.com
