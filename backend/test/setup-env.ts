// The tests use their own database, so they never touch the real data.
process.env.DB_NAME = 'taffouh_test';
process.env.DB_USER ??= 'taffouh';
process.env.DB_PASSWORD ??= 'taffouh123';
process.env.DB_PORT ??= '5433';
process.env.JWT_SECRET ??= 'test-secret';
process.env.EMPLOYEE_EMAIL = 'employee@test.ps';
process.env.EMPLOYEE_PASSWORD = 'Employee123';
