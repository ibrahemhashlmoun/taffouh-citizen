# Database

PostgreSQL database with four tables: `users`, `services`, `requests`, and `status_history`.

- Tables (migration): `backend/src/database/migrations`
- First data (seed): `backend/src/database/seed.ts`

Commands (from the `backend` folder):

```
npm run migration:run
npm run seed
```
