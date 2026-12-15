import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsNotEmpty, IsOptional, IsString, IsUrl, MaxLength } from 'class-validator';

export class UpdateConversationDto {
    @ApiPropertyOptional({ example: 'Tên nhóm mới' })
    @IsOptional()
    @IsString()
    @IsNotEmpty()
    @MaxLength(128)
    @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
    name?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsUrl()
    @MaxLength(500)
    avatarUrl?: string;
}