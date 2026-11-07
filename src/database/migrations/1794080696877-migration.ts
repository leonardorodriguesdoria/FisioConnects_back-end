import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1794080696877 implements MigrationInterface {
    name = 'Migration1794080696877'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "profissional" DROP COLUMN "city"`);
        await queryRunner.query(`ALTER TABLE "profissional" ADD "city" text array NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "profissional" DROP COLUMN "city"`);
        await queryRunner.query(`ALTER TABLE "profissional" ADD "city" character varying NOT NULL`);
    }

}
