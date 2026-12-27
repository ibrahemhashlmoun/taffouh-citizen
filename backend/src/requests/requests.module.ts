import { Module } from '@nestjs/common';
import { ServicesModule } from '../services/services.module';
import { CasesFacade } from './cases.facade';
import { ReferenceNumberService } from './reference-number.service';
import { RequestsController } from './requests.controller';
import { StatusHistoryService } from './status-history.service';

@Module({
  imports: [ServicesModule],
  controllers: [RequestsController],
  providers: [CasesFacade, ReferenceNumberService, StatusHistoryService],
})
export class RequestsModule {}
