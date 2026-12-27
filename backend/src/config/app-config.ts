import { config } from 'dotenv';
import { join } from 'path';

// Singleton pattern: the settings are read once and the same object is used everywhere.
export class AppConfig {
  private static instance: AppConfig;

  readonly port: number;
  readonly dbHost: string;
  readonly dbPort: number;
  readonly dbUser: string;
  readonly dbPassword: string;
  readonly dbName: string;
  readonly jwtSecret: string;
  readonly employeeEmail: string;
  readonly employeePassword: string;

  // The constructor is private, so no other class can write "new AppConfig()".
  private constructor() {
    config({ path: join(process.cwd(), '..', '.env'), quiet: true });

    this.port = Number(process.env.PORT ?? 3000);
    this.dbHost = process.env.DB_HOST ?? 'localhost';
    this.dbPort = Number(process.env.DB_PORT ?? 5432);
    this.dbUser = this.required('DB_USER');
    this.dbPassword = this.required('DB_PASSWORD');
    this.dbName = this.required('DB_NAME');
    this.jwtSecret = this.required('JWT_SECRET');
    this.employeeEmail = this.required('EMPLOYEE_EMAIL');
    this.employeePassword = this.required('EMPLOYEE_PASSWORD');
  }

  static getInstance(): AppConfig {
    if (!AppConfig.instance) {
      AppConfig.instance = new AppConfig();
    }
    return AppConfig.instance;
  }

  private required(name: string): string {
    const value = process.env[name];
    if (!value) {
      throw new Error(`Missing setting in .env file: ${name}`);
    }
    return value;
  }
}
