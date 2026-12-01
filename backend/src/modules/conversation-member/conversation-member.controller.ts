import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ConversationMemberService } from './conversation-member.service';
import { CreateConversationMemberDto } from './dto/create-conversation-member.dto';
import { UpdateConversationMemberDto } from './dto/update-conversation-member.dto';

@Controller('conversation-member')
export class ConversationMemberController {
  constructor(private readonly conversationMemberService: ConversationMemberService) {}

  @Post()
  create(@Body() createConversationMemberDto: CreateConversationMemberDto) {
    return this.conversationMemberService.create(createConversationMemberDto);
  }

  @Get()
  findAll() {
    return this.conversationMemberService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.conversationMemberService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateConversationMemberDto: UpdateConversationMemberDto) {
    return this.conversationMemberService.update(+id, updateConversationMemberDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.conversationMemberService.remove(+id);
  }
}
