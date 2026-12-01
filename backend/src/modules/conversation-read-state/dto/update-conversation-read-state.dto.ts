import { PartialType } from '@nestjs/swagger';
import { CreateConversationReadStateDto } from './create-conversation-read-state.dto';

export class UpdateConversationReadStateDto extends PartialType(CreateConversationReadStateDto) {}
