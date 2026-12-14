import { MigrationInterface, QueryRunner } from "typeorm";

export class AddDirectKeyUnreadCountAndMemberActiveIndex1797176865463 implements MigrationInterface {
    name = 'AddDirectKeyUnreadCountAndMemberActiveIndex1797176865463'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "conversations" ADD "direct_key" character varying(80)`);
        await queryRunner.query(`ALTER TABLE "conversation_read_states" ADD "unread_count" integer NOT NULL DEFAULT '0'`);
        await queryRunner.query(`CREATE INDEX "idx_conversation_members_user_active" ON "conversation_members"  ("user_id", "conversation_id") WHERE left_at IS NULL`);
        await queryRunner.query(`CREATE UNIQUE INDEX "idx_conversations_direct_key" ON "conversations"  ("direct_key") WHERE type = 'direct' AND direct_key IS NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "public"."idx_conversations_direct_key"`);
        await queryRunner.query(`DROP INDEX "public"."idx_conversation_members_user_active"`);
        await queryRunner.query(`ALTER TABLE "conversation_read_states" DROP COLUMN "unread_count"`);
        await queryRunner.query(`ALTER TABLE "conversations" DROP COLUMN "direct_key"`);
    }

}
