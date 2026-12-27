import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { dataSourceOptions } from './database/data-source';
import { HealthController } from './health.controller';
import { RequestsModule } from './requests/requests.module';
import { ServicesModule } from './services/services.module';

@Module({
  imports: [
    TypeOrmModule.forRoot(dataSourceOptions),
    AuthModule,
    ServicesModule,
    RequestsModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
