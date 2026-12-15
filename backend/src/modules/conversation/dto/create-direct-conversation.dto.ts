import { ApiProperty } from '@nestjs/swagger';
import { IsUUID } from 'class-validator';

export class CreateDirectConversationDto {
    @ApiProperty({ description: 'ID của người muốn nhắn tin cùng' })
    @IsUUID()
    targetUserId: string;
}