import { DataSource, DataSourceOptions } from 'typeorm';
import { AppConfig } from '../config/app-config';
import { CaseRequest } from '../requests/request.entity';
import { StatusHistory } from '../requests/status-history.entity';
import { MunicipalService } from '../services/service.entity';
import { User } from '../users/user.entity';
import { CreateTables1766600000000 } from './migrations/1766600000000-create-tables';

const config = AppConfig.getInstance();
const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

export const dataSourceOptions: DataSourceOptions = {
  type: 'postgres',
  host: config.dbHost,
  port: config.dbPort,
  username: config.dbUser,
  password: config.dbPassword,
  database: config.dbName,
  entities: [User, MunicipalService, CaseRequest, StatusHistory],
  migrations: [CreateTables1766600000000],
  extra: { options: `-c timezone=${timeZone}` }, // same time zone as the server
  migrationsRun: true, // create the tables automatically on start
};

export const AppDataSource = new DataSource(dataSourceOptions);
