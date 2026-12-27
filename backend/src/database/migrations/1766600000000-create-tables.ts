import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateTables1766600000000 implements MigrationInterface {
  name = 'CreateTables1766600000000';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE users (
        id SERIAL PRIMARY KEY,
        full_name VARCHAR(100) NOT NULL,
        email VARCHAR(150) NOT NULL UNIQUE,
        phone VARCHAR(20) NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        role VARCHAR(20) NOT NULL CHECK (role IN ('CITIZEN', 'EMPLOYEE')),
        created_at TIMESTAMP NOT NULL DEFAULT now()
      )
    `);

    await queryRunner.query(`
      CREATE TABLE services (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        description TEXT,
        required_documents TEXT NOT NULL,
        fees DECIMAL(8,2) NOT NULL,
        duration_days INTEGER NOT NULL
      )
    `);

    await queryRunner.query(`
      CREATE TABLE requests (
        id SERIAL PRIMARY KEY,
        reference_no VARCHAR(20) NOT NULL UNIQUE,
        citizen_id INTEGER NOT NULL REFERENCES users(id),
        service_id INTEGER REFERENCES services(id),
        type VARCHAR(10) NOT NULL CHECK (type IN ('SERVICE', 'REPORT')),
        report_category VARCHAR(20)
          CHECK (report_category IN ('ROADS_LIGHTING', 'WASTE', 'WATER')),
        details TEXT NOT NULL,
        location VARCHAR(255),
        status VARCHAR(20) NOT NULL
          CHECK (status IN ('SUBMITTED', 'UNDER_REVIEW', 'COMPLETED', 'REJECTED')),
        created_at TIMESTAMP NOT NULL DEFAULT now()
      )
    `);

    await queryRunner.query(`
      CREATE TABLE status_history (
        id SERIAL PRIMARY KEY,
        request_id INTEGER NOT NULL REFERENCES requests(id) ON DELETE CASCADE,
        changed_by INTEGER NOT NULL REFERENCES users(id),
        old_status VARCHAR(20),
        new_status VARCHAR(20) NOT NULL,
        note TEXT,
        changed_at TIMESTAMP NOT NULL DEFAULT now()
      )
    `);

    // Gives the next number for the reference number (BR-04).
    await queryRunner.query('CREATE SEQUENCE reference_no_seq');
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP SEQUENCE reference_no_seq');
    await queryRunner.query('DROP TABLE status_history');
    await queryRunner.query('DROP TABLE requests');
    await queryRunner.query('DROP TABLE services');
    await queryRunner.query('DROP TABLE users');
  }
}
