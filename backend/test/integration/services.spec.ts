import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { createTestApp, loginAsCitizen } from './test-app';

type Headers = { Authorization: string };

describe('Services', () => {
  let app: INestApplication;
  let citizen: Headers;

  beforeAll(async () => {
    app = await createTestApp();
    citizen = await loginAsCitizen(app);
  });
  afterAll(() => app.close());

  it('TC-03: shows the documents, fees, and duration', async () => {
    const response = await request(app.getHttpServer())
      .get('/api/services')
      .set(citizen);
    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(2);
    expect(response.body[0]).toMatchObject({
      name: 'Water Subscription',
      requiredDocuments: expect.any(String),
      fees: 150,
      durationDays: 7,
    });
  });

  it('TC-03: refuses a user who is not logged in', async () => {
    const response = await request(app.getHttpServer()).get('/api/services');
    expect(response.status).toBe(401);
  });

  it('TC-03: refuses a wrong token', async () => {
    const response = await request(app.getHttpServer())
      .get('/api/services')
      .set({ Authorization: 'Bearer wrong' });
    expect(response.status).toBe(401);
  });
});
