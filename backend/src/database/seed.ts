import { hash } from 'bcryptjs';
import { DataSource } from 'typeorm';
import { AppConfig } from '../config/app-config';
import { MunicipalService } from '../services/service.entity';
import { Role, User } from '../users/user.entity';
import { AppDataSource } from './data-source';

const initialServices = [
  {
    name: 'Water Subscription',
    description: 'Connect a new house or shop to the water network.',
    requiredDocuments: 'ID card copy, proof of property ownership',
    fees: 150,
    durationDays: 7,
  },
  {
    name: 'Residence Certificate',
    description: 'A certificate that proves you live in Taffouh.',
    requiredDocuments: 'ID card copy, recent electricity or water bill',
    fees: 10,
    durationDays: 2,
  },
];

// Adds the first data. It is safe to run it more than once.
export async function seed(dataSource: DataSource) {
  const config = AppConfig.getInstance();
  const users = dataSource.getRepository(User);
  const services = dataSource.getRepository(MunicipalService);

  const email = config.employeeEmail.toLowerCase();
  if (!(await users.existsBy({ email }))) {
    await users.save({
      fullName: 'Municipality Employee',
      email,
      phone: '0590000000',
      passwordHash: await hash(config.employeePassword, 10),
      role: Role.EMPLOYEE,
    });
  }

  if ((await services.count()) === 0) {
    await services.save(initialServices);
  }
}

async function run() {
  await AppDataSource.initialize();
  await seed(AppDataSource);
  await AppDataSource.destroy();
  console.log('Seed data is ready.');
}

if (require.main === module) {
  void run();
}
