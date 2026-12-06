import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import { SearchUserDto } from './dto/search-user.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';


export interface PublicUserProfile {
  id: string;
  username: string;
  displayName: string;
  avatarUrl?: string;
  bio?: string;
  createdAt: Date;
}
@Injectable()
export class UserService {

  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,

  ) { }

  async searchUsers(
    currentUserId: string,
    query: SearchUserDto,
  ): Promise<PublicUserProfile[]> {
    const keyword = query.q?.trim();

    if (!keyword) {
      return [];
    }

    const escaped = keyword.replace(/[%_\\]/g, '\\$&');
    const pattern = `%${escaped}%`;

    const users = await this.userRepo
      .createQueryBuilder('user')
      .select([
        'user.id',
        'user.username',
        'user.displayName',
        'user.avatarUrl',
        'user.bio',
        'user.created_at',
      ])
      .where('user.id != :currentUserId', { currentUserId })
      .andWhere("(user.username ILIKE :pattern ESCAPE '\\' OR user.displayName ILIKE :pattern ESCAPE '\\')",
        { pattern },)
      .orderBy('user.displayName', 'ASC')
      .limit(query.limit)
      .getMany();

    return users.map((u) => this.toPublicProfile(u));
  }
  private toPublicProfile(user: User): PublicUserProfile {
    return {
      id: user.id,
      username: user.username,
      displayName: user.displayName,
      avatarUrl: user.avatarUrl,
      bio: user.bio,
      createdAt: user.created_at,
    };
  }


  async getPublicProfile(userId: string): Promise<PublicUserProfile> {
    const user = await this.userRepo.findOne({
      where: { id: userId },
      select: {
        id: true,
        username: true,
        displayName: true,
        avatarUrl: true,
        bio: true,
        created_at: true,
      },
    });

    if (!user) {
      throw new NotFoundException('USER_NOT_FOUND');
    }

    return this.toPublicProfile(user);
  }

  async updateMyProfile(userId: string, dto: UpdateProfileDto) {
    const user = await this.userRepo.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('USER_NOT_FOUND');
    }
    if (dto.displayName !== undefined) user.displayName = dto.displayName;
    if (dto.bio !== undefined) user.bio = dto.bio;
    if (dto.avatarUrl !== undefined) user.avatarUrl = dto.avatarUrl;
    if (dto.phone !== undefined) user.phone = dto.phone;

    const updated = await this.userRepo.save(user);

    return {
      id: updated.id,
      username: updated.username,
      email: updated.email,
      displayName: updated.displayName,
      avatarUrl: updated.avatarUrl,
      bio: updated.bio,
      phone: updated.phone,
      updatedAt: updated.updated_at,
    };
  }

  findByEmail(email: string): Promise<User | null> {
    return this.userRepo.findOne({
      where: { email },
    })
  }

  findByUsername(username: string): Promise<User | null> {
    return this.userRepo.findOne({
      where: { username }
    })
  }

  async findByUsernameOrEmail(identifier: string): Promise<User | null> {
    const trimmed = identifier.trim();
    return this.userRepo
      .createQueryBuilder('user')
      .where('LOWER(user.username) = LOWER(:identifier)', { identifier: trimmed })
      .orWhere('LOWER(user.email) = LOWER(:identifier)', { identifier: trimmed })
      .getOne();
  }

  async findById(id: string): Promise<User | null> {
    return this.userRepo.findOne({
      where: { id },
      relations: { roleSetting: true },
    });
  }
}

