import { INestApplication } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { seed } from '../../src/database/seed';
import { MunicipalService } from '../../src/services/service.entity';
import { Role, User } from '../../src/users/user.entity';
import { createTestApp } from './test-app';

describe('Database', () => {
  let app: INestApplication;
  let dataSource: DataSource;

  beforeAll(async () => {
    app = await createTestApp();
    dataSource = app.get(DataSource);
  });
  afterAll(() => app.close());

  it('has the seed data only once, even if the seed runs again', async () => {
    await seed(dataSource);
    expect(await dataSource.manager.count(MunicipalService)).toBe(2);
    expect(
      await dataSource.manager.countBy(User, { role: Role.EMPLOYEE }),
    ).toBe(1);
  });

  it('can insert, read, update, and delete a service', async () => {
    const services = dataSource.getRepository(MunicipalService);
    const { id } = await services.save({
      name: 'Test service',
      requiredDocuments: 'ID card copy',
      fees: 5.5,
      durationDays: 1,
    });
    expect((await services.findOneByOrFail({ id })).fees).toBe(5.5);

    await services.update(id, { fees: 7 });
    expect((await services.findOneByOrFail({ id })).fees).toBe(7);

    await services.delete(id);
    expect(await services.findOneBy({ id })).toBeNull();
  });
});
