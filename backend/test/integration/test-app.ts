import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { Client } from 'pg';
import request from 'supertest';
import { DataSource } from 'typeorm';
import { AppModule } from '../../src/app.module';
import { AppConfig } from '../../src/config/app-config';
import { AppDataSource } from '../../src/database/data-source';
import { seed } from '../../src/database/seed';
import { setupApp } from '../../src/setup-app';

// Creates the test database if it does not exist, then empties it.
async function prepareDatabase() {
  const config = AppConfig.getInstance();
  const client = new Client({
    host: config.dbHost,
    port: config.dbPort,
    user: config.dbUser,
    password: config.dbPassword,
    database: 'postgres',
  });
  await client.connect();
  const found = await client.query(
    "SELECT 1 FROM pg_database WHERE datname = 'taffouh_test'",
  );
  if (found.rowCount === 0) {
    await client.query('CREATE DATABASE taffouh_test');
  }
  await client.end();

  const dataSource = new DataSource({
    ...AppDataSource.options,
    migrationsRun: false,
  });
  await dataSource.initialize();
  await dataSource.query('DROP SCHEMA public CASCADE');
  await dataSource.query('CREATE SCHEMA public');
  await dataSource.runMigrations();
  await seed(dataSource);
  await dataSource.destroy();
}

export async function createTestApp(): Promise<INestApplication> {
  await prepareDatabase();
  const module = await Test.createTestingModule({
    imports: [AppModule],
  }).compile();
  const app = module.createNestApplication();
  setupApp(app);
  await app.init();
  return app;
}

export const citizen = {
  fullName: 'Ahmad Ali',
  email: 'ahmad@test.ps',
  phone: '0591234567',
  password: 'Citizen123',
};

export function registerCitizen(app: INestApplication, email = citizen.email) {
  return request(app.getHttpServer())
    .post('/api/auth/register')
    .send({ ...citizen, email });
}

// Logs in and returns the header that protected endpoints need.
export async function loginAs(
  app: INestApplication,
  email: string,
  password: string,
) {
  const response = await request(app.getHttpServer())
    .post('/api/auth/login')
    .send({ email, password });
  return { Authorization: `Bearer ${response.body.token}` };
}

export async function loginAsCitizen(
  app: INestApplication,
  email = citizen.email,
) {
  await registerCitizen(app, email);
  return loginAs(app, email, citizen.password);
}

export function loginAsEmployee(app: INestApplication) {
  return loginAs(app, 'employee@test.ps', 'Employee123');
}
