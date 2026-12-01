import { Module } from '@nestjs/common';
import { ConversationReadStateService } from './conversation-read-state.service';
import { ConversationReadStateController } from './conversation-read-state.controller';

@Module({
  controllers: [ConversationReadStateController],
  providers: [ConversationReadStateService],
})
export class ConversationReadStateModule {}
