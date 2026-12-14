import { BaseEntity } from 'src/common/base/base-entity.base';
import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from 'src/modules/user/entities/user.entity';
import { Conversation } from 'src/modules/conversation/entities/conversation.entity';
import { Message } from 'src/modules/message/entities/message.entity';

@Entity('conversation_read_states')
@Index(['conversationId', 'userId'], { unique: true })
export class ConversationReadState extends BaseEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'conversation_id', type: 'uuid' })
  conversationId: string;

  @Column({ name: 'user_id', type: 'uuid' })
  userId: string;

  @Column({ name: 'last_read_message_id', type: 'uuid', nullable: true })
  lastReadMessageId?: string;

  @Column({ name: 'read_at', type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  readAt: Date;

  @Column({ name: 'unread_count', type: 'int', default: 0 })
  unreadCount: number;

  @ManyToOne(() => Conversation, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'conversation_id' })
  conversation: Conversation;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => Message, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'last_read_message_id' })
  lastReadMessage?: Message;
}
