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

  const changeStatus = (user: Headers, status: string) =>
    request(app.getHttpServer())
      .patch(`/api/employee/requests/${caseId}/status`)
      .set(user)
      .send({ status });

  it('TC-08: refuses a change that is not allowed', async () => {
    expect((await changeStatus(employee, 'COMPLETED')).status).toBe(409);
    expect((await changeStatus(employee, 'WRONG')).status).toBe(400);
    expect((await changeStatus(citizen, 'UNDER_REVIEW')).status).toBe(403);
  });

  it('TC-08: changes the status and saves it in the history', async () => {
    const response = await changeStatus(employee, 'UNDER_REVIEW');
    expect(response.status).toBe(200);

    const { body } = await request(app.getHttpServer())
      .get(`/api/requests/${caseId}`)
      .set(citizen);
    expect(body.status).toBe('UNDER_REVIEW');
    expect(body.history[1]).toMatchObject({
      oldStatus: 'SUBMITTED',
      newStatus: 'UNDER_REVIEW',
      changedBy: 'Municipality Employee',
    });
  });

  it('TC-10: a case cannot be cancelled after the review starts', async () => {
    const response = await request(app.getHttpServer())
      .delete(`/api/requests/${caseId}`)
      .set(citizen);
    expect(response.status).toBe(409);
  });

  const addNote = (user: Headers, note: string) =>
    request(app.getHttpServer())
      .post(`/api/employee/requests/${caseId}/notes`)
      .set(user)
      .send({ note });

  it('TC-09: saves a note without changing the status', async () => {
    const response = await addNote(employee, 'We called the citizen');
    expect(response.status).toBe(201);

    const { body } = await request(app.getHttpServer())
      .get(`/api/requests/${caseId}`)
      .set(citizen);
    expect(body.status).toBe('UNDER_REVIEW');
    expect(body.history[2].note).toBe('We called the citizen');
  });

  it('TC-09: refuses an empty note and a citizen', async () => {
    expect((await addNote(employee, '  ')).status).toBe(400);
    expect((await addNote(citizen, 'Hello')).status).toBe(403);
  });
});
