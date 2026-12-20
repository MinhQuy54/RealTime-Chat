import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { ResponseCommon } from 'src/common/dto/response.dto';
import { CurrentUser } from 'src/modules/core/auth/decorators/current-user.decorator';
import { CreateDirectConversationDto } from './dto/create-direct-conversation.dto';

import { ConversationService } from './conversation.service';
import { CreateGroupConversationDto } from './dto/create-group-conversation.dto';

@ApiTags('Conversations')
@ApiBearerAuth()
@Controller('conversations')
export class ConversationController {
  constructor(private readonly conversationService: ConversationService) { }

  @Post('direct')
  async createDirect(
    @CurrentUser('userId') currentUserId: string,
    @Body() dto: CreateDirectConversationDto,
  ) {
    const data = await this.conversationService.createDirectConversation(
      currentUserId,
      dto,
    );
    return ResponseCommon.ok(data, 'DIRECT_CONVERSATION_SUCCESS');
  }
  @Post('group')
  async createGroup(
    @CurrentUser('userId') currentUserId: string,
    @Body() dto: CreateGroupConversationDto,
  ) {
    const data = await this.conversationService.createGroupConversation(
      currentUserId,
      dto,
    );
    return ResponseCommon.created(data, 'GROUP_CONVERSATION_CREATED');
  }

  @Get(':id')
  async getDetail(
    @CurrentUser('userId') currentUserId: string,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    const data = await this.conversationService.getConversationDetail(
      id,
      currentUserId,
    );
    return ResponseCommon.ok(data, 'GET_CONVERSATION_DETAIL_SUCCESS');
  }
}