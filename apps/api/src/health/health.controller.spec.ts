import { HealthService } from './health.service';

describe('HealthService', () => {
  it('returns an ok status', () => {
    expect(new HealthService().getHealth()).toEqual({ status: 'ok' });
  });
});
