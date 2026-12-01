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
import { User } from 'src/modules/user/entities/user.entity';
import { Conversation } from 'src/modules/conversation/entities/conversation.entity';
import { MessageAttachment } from 'src/modules/message-attachment/entities/message-attachment.entity';

export enum MessageType {
  TEXT = 'text',
  IMAGE = 'image',
  FILE = 'file',
  SYSTEM = 'system',
}

@Entity('messages')
@Index('idx_messages_conversation_created', ['conversationId', 'created_at'])
export class Message extends BaseEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'conversation_id', type: 'uuid' })
  conversationId: string;

  @Column({ name: 'sender_id', type: 'uuid' })
  senderId: string;

  @Column({ name: 'content', type: 'text', nullable: true })
  content?: string;

  @Column({
    name: 'message_type',
    type: 'enum',
    enum: MessageType,
    default: MessageType.TEXT,
  })
  messageType: MessageType;

  @Index({ unique: true, where: 'client_message_id IS NOT NULL' })
  @Column({ name: 'client_message_id', type: 'varchar', length: 64, nullable: true })
  clientMessageId?: string;

  @Column({ name: 'edited_at', type: 'timestamptz', nullable: true })
  editedAt?: Date;

  @ManyToOne(() => Conversation, (c) => c.messages, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'conversation_id' })
  conversation: Conversation;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'sender_id' })
  sender: User;

  @OneToMany(() => MessageAttachment, (attachment) => attachment.message)
  attachments: MessageAttachment[];
}
