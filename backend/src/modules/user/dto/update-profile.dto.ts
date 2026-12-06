import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsOptional, IsString, IsUrl, MaxLength, MinLength } from 'class-validator';

export class UpdateProfileDto {
    @ApiPropertyOptional({ example: 'Nguyễn Minh Quý' })
    @IsOptional()
    @IsString()
    @MinLength(2)
    @MaxLength(80)
    @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
    displayName?: string;

    @ApiPropertyOptional({ example: 'Backend Developer' })
    @IsOptional()
    @IsString()
    @MaxLength(300)
    @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
    bio?: string;

    @ApiPropertyOptional({ example: 'https://example.com/avatar.png' })
    @IsOptional()
    @IsUrl({}, { message: 'avatarUrl phải là một URL hợp lệ' })
    @MaxLength(500)
    avatarUrl?: string;

    @ApiPropertyOptional({ example: '0901234567' })
    @IsOptional()
    @IsString()
    @MaxLength(20)
    @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
    phone?: string;
}