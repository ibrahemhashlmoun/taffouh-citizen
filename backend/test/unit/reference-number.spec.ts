import { ReferenceNumberService } from '../../src/requests/reference-number.service';
import { CaseType } from '../../src/requests/request.entity';

describe('Reference number', () => {
  const service = new ReferenceNumberService();

  it('starts with REQ for a service request', () => {
    expect(service.format(CaseType.SERVICE, 2026, 1)).toBe('REQ-2026-0001');
  });

  it('starts with REP for a problem report', () => {
    expect(service.format(CaseType.REPORT, 2026, 25)).toBe('REP-2026-0025');
  });
});
