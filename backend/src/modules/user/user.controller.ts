import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { ResponseCommon } from 'src/common/dto/response.dto';
import { CurrentUser } from 'src/modules/core/auth/decorators/current-user.decorator';
import { SearchUserDto } from './dto/search-user.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { UserService } from './user.service';

@ApiTags('Users')
@ApiBearerAuth()
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('search')
  async searchUsers(
    @CurrentUser('userId') currentUserId: string,
    @Query() query: SearchUserDto,
  ) {
    const users = await this.userService.searchUsers(currentUserId, query);
    return ResponseCommon.ok(users, 'SEARCH_USERS_SUCCESS');
  }

  @Patch('me')
  async updateMe(
    @CurrentUser('userId') currentUserId: string,
    @Body() dto: UpdateProfileDto,
  ) {
    const profile = await this.userService.updateMyProfile(currentUserId, dto);
    return ResponseCommon.ok(profile, 'UPDATE_PROFILE_SUCCESS');
  }

  @Get(':id')
  async getUserProfile(@Param('id', ParseUUIDPipe) id: string) {
    const profile = await this.userService.getPublicProfile(id);
    return ResponseCommon.ok(profile, 'GET_USER_PROFILE_SUCCESS');
  }
}
