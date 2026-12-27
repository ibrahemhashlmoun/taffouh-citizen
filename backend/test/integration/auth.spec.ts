import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { createTestApp, registerCitizen } from './test-app';

describe('Auth', () => {
  let app: INestApplication;

  beforeAll(async () => {
    app = await createTestApp();
  });
  afterAll(() => app.close());

  it('TC-01: registers a citizen without returning the password', async () => {
    const response = await registerCitizen(app);
    expect(response.status).toBe(201);
    expect(response.body).toEqual({
      id: expect.any(Number),
      fullName: 'Ahmad Ali',
      role: 'CITIZEN',
    });
  });

  it('TC-01: refuses an email that is already used', async () => {
    expect((await registerCitizen(app)).status).toBe(409);
  });

  it('TC-01: refuses invalid data', async () => {
    const response = await request(app.getHttpServer())
      .post('/api/auth/register')
      .send({ email: 'wrong' });
    expect(response.status).toBe(400);
  });
});
