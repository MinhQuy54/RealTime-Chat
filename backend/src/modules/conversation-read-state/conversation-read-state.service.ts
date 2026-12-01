import { Injectable } from '@nestjs/common';
import { CreateConversationReadStateDto } from './dto/create-conversation-read-state.dto';
import { UpdateConversationReadStateDto } from './dto/update-conversation-read-state.dto';

@Injectable()
export class ConversationReadStateService {
  create(createConversationReadStateDto: CreateConversationReadStateDto) {
    return 'This action adds a new conversationReadState';
  }

  findAll() {
    return `This action returns all conversationReadState`;
  }

  findOne(id: number) {
    return `This action returns a #${id} conversationReadState`;
  }

  update(id: number, updateConversationReadStateDto: UpdateConversationReadStateDto) {
    return `This action updates a #${id} conversationReadState`;
  }

  remove(id: number) {
    return `This action removes a #${id} conversationReadState`;
  }
}
