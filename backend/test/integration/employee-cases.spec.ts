import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { createTestApp, loginAsCitizen, loginAsEmployee } from './test-app';

type Headers = { Authorization: string };

describe('Employee cases', () => {
  let app: INestApplication;
  let citizen: Headers;
  let employee: Headers;
  let caseId: number;

  beforeAll(async () => {
    app = await createTestApp();
    citizen = await loginAsCitizen(app);
    employee = await loginAsEmployee(app);
    const { body } = await request(app.getHttpServer())
      .post('/api/requests')
      .set(citizen)
      .send({ serviceId: 1, details: 'New house' });
    caseId = body.id;
  });
  afterAll(() => app.close());

  it('TC-07: shows all cases with the citizen name', async () => {
    const response = await request(app.getHttpServer())
      .get('/api/employee/requests')
      .set(employee);
    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(1);
    expect(response.body[0]).toMatchObject({
      id: caseId,
      type: 'SERVICE',
      citizenName: 'Ahmad Ali',
      status: 'SUBMITTED',
    });
  });

  it('TC-07: a citizen cannot see all cases', async () => {
    const response = await request(app.getHttpServer())
      .get('/api/employee/requests')
      .set(citizen);
    expect(response.status).toBe(403);
  });
});
