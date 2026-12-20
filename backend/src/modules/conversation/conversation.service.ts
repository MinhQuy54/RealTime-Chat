import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateConversationDto } from './dto/create-conversation.dto';
import { UpdateConversationDto } from './dto/update-conversation.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Conversation, ConversationType } from './entities/conversation.entity';
import { In, IsNull, Repository } from 'typeorm';
import { ConversationMember, MemberRole } from '../conversation-member/entities/conversation-member.entity';
import { ConversationReadState } from '../conversation-read-state/entities/conversation-read-state.entity';
import { User } from '../user/entities/user.entity';
import { DataSource } from 'typeorm';
import { CreateDirectConversationDto } from './dto/create-direct-conversation.dto';
import { QueryBuilder } from 'typeorm/browser';
import { CreateGroupConversationDto } from './dto/create-group-conversation.dto';

@Injectable()
export class ConversationService {
  constructor(
    @InjectRepository(Conversation)
    private readonly conversationRepo: Repository<Conversation>,

    @InjectRepository(ConversationMember)
    private readonly memberRepo: Repository<ConversationMember>,

    @InjectRepository(ConversationReadState)
    private readonly readStateRepo: Repository<ConversationReadState>,

    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
    private readonly dataSource: DataSource
  ) { }

  async createDirectConversation(currentUserId: string, dto: CreateDirectConversationDto) {

    if (dto.targetUserId === currentUserId) {
      throw new BadRequestException('CANNOT_CREATE_DIRECT_WITH_SELF');
    }

    const targetUser = await this.userRepo.findOne({
      where: { id: dto.targetUserId },
      select: { id: true }
    })

    if (!targetUser) {
      throw new NotFoundException('TARGET_USER_NOT_FOUND');
    }
    const directKey = [currentUserId, dto.targetUserId].sort().join(':');

    const existing = await this.conversationRepo.findOne({
      where: {
        directKey,
        type: ConversationType.DIRECT
      }
    })

    if (existing) {
      return this.getConversationDetail(existing.id, currentUserId)
    }

    try {
      const created = await this.dataSource.transaction(async (manager) => {
        const conv = manager.create(Conversation, {
          type: ConversationType.DIRECT,
          directKey
        })
        const savedConv = await manager.save(conv);

        const members = [currentUserId, dto.targetUserId].map((userId) =>
          manager.create(ConversationMember, {
            conversationId: savedConv.id,
            userId,
            role: MemberRole.MEMBER
          }))

        await manager.save(members)
        const readStates = [currentUserId, dto.targetUserId].map((userId) =>
          manager.create(ConversationReadState, {
            conversationId: savedConv.id,
            userId,
            unreadCount: 0,
          }),
        );
        await manager.save(readStates);

        return savedConv;
      })

      return this.getConversationDetail(created.id, currentUserId);
    } catch (error: any) {
      const errorCode = error?.driverError?.code ?? error?.code;
      const constraint = error?.driverError?.constraint;

      if (
        errorCode === '23505' &&
        constraint === 'idx_conversations_direct_key'
      ) {
        const winner = await this.conversationRepo.findOne({
          where: {
            directKey,
            type: ConversationType.DIRECT,
          },
        });

        if (winner) {
          return this.getConversationDetail(winner.id, currentUserId);
        }
      }

      throw error;
    }
  }


  async createGroupConversation(
    currentUserId: string,
    dto: CreateGroupConversationDto,
  ) {
    const otherUserIds = [...new Set(dto.memberIds)].filter((id) => id !== currentUserId);

    if (otherUserIds.length < 2) {
      throw new BadRequestException('GROUP_REQUIRES_AT_LEAST_2_OTHER_MEMBERS');
    }

    const users = await this.userRepo.find({
      where: { id: In(otherUserIds) },
      select: { id: true }
    });

    if (users.length !== otherUserIds.length) {
      throw new BadRequestException('SOME_USERS_NOT_FOUND');
    }

    const created = await this.dataSource.transaction(async (manager) => {
      const conv = manager.create(Conversation, {
        type: ConversationType.GROUP,
        name: dto.name,
        avatarUrl: dto.avatarUrl
      })

      const savedConv = await manager.save(conv);
      const allUserIds = [currentUserId, ...otherUserIds];
      const members = allUserIds.map((userId) => manager.create(ConversationMember, {
        conversationId: savedConv.id,
        userId,
        role: userId === currentUserId ? MemberRole.ADMIN : MemberRole.MEMBER
      }));
      await manager.save(members);

      const readStates = allUserIds.map((userId) => manager.create(
        ConversationReadState, {
        conversationId: savedConv.id,
        userId,
        unreadCount: 0
      }));
      await manager.save(readStates)
      return savedConv;
    })

    return this.getConversationDetail(created.id, currentUserId);
  }

  async getConversationDetail(conversationId: string, currentUserId: string) {
    await this.assertActiveMember(conversationId, currentUserId);

    const conv = await this.conversationRepo
      .createQueryBuilder('c')
      .leftJoinAndSelect('c.members', 'members', 'members.leftAt IS NULL')
      .leftJoinAndSelect('members.user', 'user')
      .where('c.id = :conversationId', { conversationId })
      .getOne();

    if (!conv) {
      throw new NotFoundException('CONVERSATION_NOT_FOUND');
    }

    const readState = await this.readStateRepo.findOne({
      where: { conversationId, userId: currentUserId },
    });

    let displayName = conv.name ?? null;
    let displayAvatar = conv.avatarUrl ?? null;

    if (conv.type === ConversationType.DIRECT) {
      const other = conv.members.find((m) => m.userId !== currentUserId);
      displayName = other?.user?.displayName ?? 'Người dùng';
      displayAvatar = other?.user?.avatarUrl ?? null;
    }

    return {
      id: conv.id,
      type: conv.type,
      name: displayName,
      avatarUrl: displayAvatar,
      unreadCount: readState?.unreadCount ?? 0,
      lastMessageId: conv.lastMessageId ?? null,
      lastMessageAt: conv.lastMessageAt ?? null,
      members: conv.members.map((m) => ({
        userId: m.userId,
        username: m.user?.username,
        displayName: m.user?.displayName,
        avatarUrl: m.user?.avatarUrl ?? null,
        role: m.role,
        joinedAt: m.joinedAt,
      })),
      createdAt: conv.created_at,
    };
  }

  async assertActiveMember(
    conversationId: string,
    userId: string,
  ): Promise<ConversationMember> {
    const member = await this.memberRepo.findOne({
      where: { conversationId, userId, leftAt: IsNull() },
    });
    if (!member) {
      throw new ForbiddenException('NOT_A_CONVERSATION_MEMBER');
    }
    return member;
  }

}
