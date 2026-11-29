import { type MigrationInterface, type QueryRunner } from 'typeorm';

// Tabela de usuários do UC18 (ADR-025).
export class CreateUsersTable1795990838196 implements MigrationInterface {
  name = 'CreateUsersTable1795990838196';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE SCHEMA IF NOT EXISTS auth`);
    await queryRunner.query(`
      CREATE TABLE "auth"."users" (
        "userId" uuid NOT NULL,
        "name" character varying(120) NOT NULL,
        "email" text NOT NULL,
        "role" character varying(5) NOT NULL,
        "passwordHash" text NOT NULL,
        CONSTRAINT "PK_users_userId" PRIMARY KEY ("userId"),
        CONSTRAINT "UQ_users_email" UNIQUE ("email"),
        CONSTRAINT "CK_users_role" CHECK ("role" IN ('admin', 'user'))
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "auth"."users"`);
    await queryRunner.query(`DROP SCHEMA IF EXISTS auth`);
  }
}
