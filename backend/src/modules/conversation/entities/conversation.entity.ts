import { BaseEntity } from 'src/common/base/base-entity.base';
import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ConversationMember } from 'src/modules/conversation-member/entities/conversation-member.entity';
import { Message } from 'src/modules/message/entities/message.entity';

export enum ConversationType {
  DIRECT = 'direct',
  GROUP = 'group',
}

@Entity('conversations')
@Index('idx_conversations_direct_key', ['directKey'], {
  unique: true,
  where: "type = 'direct' AND direct_key IS NOT NULL"
})
export class Conversation extends BaseEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'enum',
    enum: ConversationType,
    default: ConversationType.DIRECT,
  })
  type: ConversationType;

  @Column({ name: 'name', type: 'varchar', length: 128, nullable: true })
  name?: string;

  @Column({ name: 'avatar_url', type: 'varchar', nullable: true })
  avatarUrl?: string;

  @Column({ name: 'direct_key', type: 'varchar', length: 80, nullable: true })
  directKey?: string | null;

  // DENORMALIZATION 
  @Column({ name: 'last_message_id', type: 'uuid', nullable: true })
  lastMessageId?: string;

  @Index()
  @Column({ name: 'last_message_at', type: 'timestamptz', nullable: true })
  lastMessageAt?: Date;

  @ManyToOne(() => Message, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'last_message_id' })
  lastMessage?: Message;

  @OneToMany(() => ConversationMember, (member) => member.conversation)
  members: ConversationMember[];

  @OneToMany(() => Message, (message) => message.conversation)
  messages: Message[];
}
