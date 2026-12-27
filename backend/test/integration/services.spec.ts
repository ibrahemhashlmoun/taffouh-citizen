import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { createTestApp, loginAsCitizen, loginAsEmployee } from './test-app';

type Headers = { Authorization: string };

describe('Services', () => {
  let app: INestApplication;
  let citizen: Headers;
  let employee: Headers;
  const data = {
    name: 'Building Permit',
    description: 'Permission to build',
    requiredDocuments: 'ID card copy',
    fees: 300,
    durationDays: 30,
  };

  beforeAll(async () => {
    app = await createTestApp();
    citizen = await loginAsCitizen(app);
    employee = await loginAsEmployee(app);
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

  it('TC-11: an employee can add, edit, and delete a service', async () => {
    const server = app.getHttpServer();

    const added = await request(server)
      .post('/api/services')
      .set(employee)
      .send(data);
    expect(added.status).toBe(201);

    const url = `/api/services/${added.body.id}`;
    const edited = await request(server)
      .put(url)
      .set(employee)
      .send({ ...data, fees: 350 });
    expect(edited.status).toBe(200);
    expect(edited.body.fees).toBe(350);

    expect((await request(server).delete(url).set(employee)).status).toBe(204);
    expect((await request(server).delete(url).set(employee)).status).toBe(404);
  });

  it('TC-11: a citizen cannot manage services', async () => {
    const response = await request(app.getHttpServer())
      .post('/api/services')
      .set(citizen)
      .send(data);
    expect(response.status).toBe(403);
  });

  it('TC-11: a service that has requests cannot be deleted', async () => {
    await request(app.getHttpServer())
      .post('/api/requests')
      .set(citizen)
      .send({ serviceId: 1, details: 'New house' });

    const response = await request(app.getHttpServer())
      .delete('/api/services/1')
      .set(employee);
    expect(response.status).toBe(409);
  });
});
