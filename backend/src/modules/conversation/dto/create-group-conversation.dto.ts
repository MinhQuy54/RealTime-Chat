import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Transform } from "class-transformer";
import { ArrayMinSize, ArrayUnique, IsArray, IsNotEmpty, IsOptional, IsString, IsUrl, IsUUID, MaxLength } from "class-validator";

export class CreateGroupConversationDto {
    @ApiProperty({ example: 'Group Backend' })
    @IsString()
    @IsNotEmpty()
    @MaxLength(128)
    @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
    name: string;

    @ApiProperty({ type: [String], description: 'List member ID (no creater' })
    @IsArray()
    @ArrayMinSize(2, { message: 'The group needs at least 2 other members besides you' })
    @ArrayUnique()
    @IsUUID('4', { each: true })
    memberIds: string[];

    @ApiPropertyOptional()
    @IsOptional()
    @IsUrl()
    @MaxLength(500)
    avatarUrl?: string;
}