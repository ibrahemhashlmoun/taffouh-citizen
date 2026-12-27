import { CaseStatus } from './request.entity';

// BR-06 and BR-07: the allowed next statuses. An empty list means a final status.
const allowedChanges: Record<CaseStatus, CaseStatus[]> = {
  [CaseStatus.SUBMITTED]: [CaseStatus.UNDER_REVIEW],
  [CaseStatus.UNDER_REVIEW]: [CaseStatus.COMPLETED, CaseStatus.REJECTED],
  [CaseStatus.COMPLETED]: [],
  [CaseStatus.REJECTED]: [],
};

export function canChangeStatus(from: CaseStatus, to: CaseStatus): boolean {
  return allowedChanges[from].includes(to);
}
