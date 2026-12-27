import { ConflictException, ForbiddenException } from '@nestjs/common';
import { CasesFacade } from '../../src/requests/cases.facade';
import { CaseStatus } from '../../src/requests/request.entity';
import { Role } from '../../src/users/user.entity';

describe('CasesFacade', () => {
  // Mocks replace the database and the other services.
  const manager = {
    save: jest.fn(async (_table, data) => ({ id: 5, ...data })),
    findOne: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };
  const dataSource = {
    manager,
    transaction: (work: (m: typeof manager) => unknown) => work(manager),
  };
  const services = { findOne: jest.fn() };
  const referenceNumbers = {
    next: jest.fn().mockResolvedValue('REQ-2026-0001'),
  };
  const history = { add: jest.fn() };
  const facade = new CasesFacade(
    dataSource as never,
    services as never,
    referenceNumbers as never,
    history as never,
  );

  beforeEach(() => jest.clearAllMocks());

  it('does all the steps when a request is submitted', async () => {
    const result = await facade.submitRequest(1, {
      serviceId: 2,
      details: 'New house',
    });

    expect(services.findOne).toHaveBeenCalledWith(2);
    expect(referenceNumbers.next).toHaveBeenCalledTimes(1);
    expect(history.add).toHaveBeenCalledTimes(1);
    expect(result).toEqual({
      id: 5,
      referenceNo: 'REQ-2026-0001',
      status: CaseStatus.SUBMITTED,
    });
  });

  it('saves nothing when the status change is not allowed', async () => {
    manager.findOne.mockResolvedValue({ id: 5, status: CaseStatus.COMPLETED });

    await expect(
      facade.changeStatus(9, 5, CaseStatus.UNDER_REVIEW),
    ).rejects.toThrow(ConflictException);
    expect(manager.update).not.toHaveBeenCalled();
    expect(history.add).not.toHaveBeenCalled();
  });

  it('refuses to cancel the case of another citizen', async () => {
    manager.findOne.mockResolvedValue({
      id: 5,
      citizenId: 1,
      status: CaseStatus.SUBMITTED,
    });

    await expect(
      facade.cancelCase({ id: 2, role: Role.CITIZEN }, 5),
    ).rejects.toThrow(ForbiddenException);
    expect(manager.delete).not.toHaveBeenCalled();
  });
});
