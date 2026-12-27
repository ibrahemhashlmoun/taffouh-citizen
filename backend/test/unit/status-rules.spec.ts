import { CaseStatus } from '../../src/requests/request.entity';
import { canChangeStatus } from '../../src/requests/status-rules';

const { SUBMITTED, UNDER_REVIEW, COMPLETED, REJECTED } = CaseStatus;

describe('Status rules (BR-06 and BR-07)', () => {
  it.each([
    [SUBMITTED, UNDER_REVIEW],
    [UNDER_REVIEW, COMPLETED],
    [UNDER_REVIEW, REJECTED],
  ])('allows %s to %s', (from, to) => {
    expect(canChangeStatus(from, to)).toBe(true);
  });

  it.each([
    [SUBMITTED, COMPLETED],
    [SUBMITTED, REJECTED],
    [UNDER_REVIEW, SUBMITTED],
    [COMPLETED, UNDER_REVIEW],
    [REJECTED, UNDER_REVIEW],
  ])('refuses %s to %s', (from, to) => {
    expect(canChangeStatus(from, to)).toBe(false);
  });
});
