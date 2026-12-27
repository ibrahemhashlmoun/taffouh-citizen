import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { createTestApp, loginAsCitizen } from './test-app';

type Headers = { Authorization: string };

describe('Citizen cases', () => {
  let app: INestApplication;
  let citizen: Headers;

  beforeAll(async () => {
    app = await createTestApp();
    citizen = await loginAsCitizen(app);
  });
  afterAll(() => app.close());

  const submitRequest = () =>
    request(app.getHttpServer())
      .post('/api/requests')
      .set(citizen)
      .send({ serviceId: 1, details: 'New house' });

  it('TC-04: saves a request with a reference number', async () => {
    const response = await submitRequest();
    expect(response.status).toBe(201);
    expect(response.body.referenceNo).toMatch(/^REQ-\d{4}-\d{4}$/);
    expect(response.body.status).toBe('SUBMITTED');
  });

  it('TC-04: gives every request a different reference number', async () => {
    const [first, second] = await Promise.all([
      submitRequest(),
      submitRequest(),
    ]);
    expect(first.body.referenceNo).not.toBe(second.body.referenceNo);
  });

  it('TC-04: refuses empty details and a wrong service', async () => {
    const server = app.getHttpServer();
    const empty = await request(server)
      .post('/api/requests')
      .set(citizen)
      .send({ serviceId: 1, details: '  ' });
    expect(empty.status).toBe(400);

    const wrong = await request(server)
      .post('/api/requests')
      .set(citizen)
      .send({ serviceId: 999, details: 'New house' });
    expect(wrong.status).toBe(404);
  });

  it('TC-05: saves a report with a reference number', async () => {
    const response = await request(app.getHttpServer())
      .post('/api/reports')
      .set(citizen)
      .send({
        category: 'WASTE',
        details: 'Garbage in the street',
        location: 'Main street',
      });
    expect(response.status).toBe(201);
    expect(response.body.referenceNo).toMatch(/^REP-/);
  });

  it('TC-05: refuses a report without a location', async () => {
    const response = await request(app.getHttpServer())
      .post('/api/reports')
      .set(citizen)
      .send({ category: 'WASTE', details: 'Garbage in the street' });
    expect(response.status).toBe(400);
  });
});
