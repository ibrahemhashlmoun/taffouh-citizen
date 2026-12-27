import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { createTestApp, loginAsCitizen, loginAsEmployee } from './test-app';

// The complete story: the citizen reports a problem and the employee solves it.
describe('Main scenario', () => {
  let app: INestApplication;

  beforeAll(async () => {
    app = await createTestApp();
  });
  afterAll(() => app.close());

  it('goes from Submitted to Completed', async () => {
    const server = app.getHttpServer();
    const citizen = await loginAsCitizen(app);
    const employee = await loginAsEmployee(app);

    const report = await request(server)
      .post('/api/reports')
      .set(citizen)
      .send({
        category: 'ROADS_LIGHTING',
        details: 'The street light is broken',
        location: 'Near the school',
      });
    const { id, referenceNo } = report.body;
    const url = `/api/employee/requests/${id}`;

    await request(server)
      .patch(`${url}/status`)
      .set(employee)
      .send({ status: 'UNDER_REVIEW' });
    await request(server)
      .post(`${url}/notes`)
      .set(employee)
      .send({ note: 'The team will go tomorrow' });
    await request(server)
      .patch(`${url}/status`)
      .set(employee)
      .send({ status: 'COMPLETED', note: 'The light is fixed' });

    const { body } = await request(server)
      .get(`/api/requests/${id}`)
      .set(citizen);
    expect(body.referenceNo).toBe(referenceNo);
    expect(body.status).toBe('COMPLETED');
    expect(body.history.map((item: { note: string }) => item.note)).toEqual([
      null,
      null,
      'The team will go tomorrow',
      'The light is fixed',
    ]);

    // Completed is a final status (BR-07).
    const again = await request(server)
      .patch(`${url}/status`)
      .set(employee)
      .send({ status: 'UNDER_REVIEW' });
    expect(again.status).toBe(409);
  });
});
