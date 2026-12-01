import { Module } from '@nestjs/common';
import { MessageAttachmentService } from './message-attachment.service';
import { MessageAttachmentController } from './message-attachment.controller';

@Module({
  controllers: [MessageAttachmentController],
  providers: [MessageAttachmentService],
})
export class MessageAttachmentModule {}
