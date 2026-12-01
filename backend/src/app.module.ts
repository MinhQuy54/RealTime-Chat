import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { dataSourceOptions } from './database/data-source';
import { AuthModule } from './modules/core/auth/auth.module';
import { UserModule } from './modules/user/user.module';
import { APP_GUARD } from '@nestjs/core';
import { JwtAuthGuard } from './modules/core/auth/guards/jwt-auth.guard';
import { ConversationModule } from './modules/conversation/conversation.module';
import { ConversationMemberModule } from './modules/conversation-member/conversation-member.module';
import { MessageModule } from './modules/message/message.module';
import { ConversationReadStateModule } from './modules/conversation-read-state/conversation-read-state.module';
import { MessageAttachmentModule } from './modules/message-attachment/message-attachment.module';

@Module({
  imports: [
    TypeOrmModule.forRoot(dataSourceOptions),
    AuthModule,
    UserModule,
    ConversationModule,
    ConversationMemberModule,
    MessageModule,
    ConversationReadStateModule,
    MessageAttachmentModule,
  ],
  controllers: [AppController],
  providers: [AppService,
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard
    }
  ],
})
export class AppModule { }
