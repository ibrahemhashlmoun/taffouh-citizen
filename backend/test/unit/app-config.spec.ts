import { AppConfig } from '../../src/config/app-config';

describe('AppConfig (Singleton)', () => {
  it('always returns the same object', () => {
    expect(AppConfig.getInstance()).toBe(AppConfig.getInstance());
  });

  it('reads the settings from the environment', () => {
    expect(AppConfig.getInstance().dbName).toBe('taffouh_test');
  });
});
