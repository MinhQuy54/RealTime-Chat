import { PartialType } from '@nestjs/swagger';
import { CreateConversationMemberDto } from './create-conversation-member.dto';

export class UpdateConversationMemberDto extends PartialType(CreateConversationMemberDto) {}
