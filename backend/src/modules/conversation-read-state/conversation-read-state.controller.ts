import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ConversationReadStateService } from './conversation-read-state.service';
import { CreateConversationReadStateDto } from './dto/create-conversation-read-state.dto';
import { UpdateConversationReadStateDto } from './dto/update-conversation-read-state.dto';

@Controller('conversation-read-state')
export class ConversationReadStateController {
  constructor(private readonly conversationReadStateService: ConversationReadStateService) {}

  @Post()
  create(@Body() createConversationReadStateDto: CreateConversationReadStateDto) {
    return this.conversationReadStateService.create(createConversationReadStateDto);
  }

  @Get()
  findAll() {
    return this.conversationReadStateService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.conversationReadStateService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateConversationReadStateDto: UpdateConversationReadStateDto) {
    return this.conversationReadStateService.update(+id, updateConversationReadStateDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.conversationReadStateService.remove(+id);
  }
}
