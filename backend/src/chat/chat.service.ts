import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Chat } from './entities/chat.entity';
import { CreateChatDto } from './dto/create-chat.dto';
import { UpdateChatDto } from './dto/update-chat.dto';

import { ChatMember } from './entities/chatmember.entity';
import { CreateChatMemberDto } from './dto/create-chatmember.dto';
import { UpdateChatMemberDto } from './dto/update-chatmember.dto';

import { Message } from './entities/message.entity';
import { CreateMessageDto } from './dto/create-message.dto';
import { UpdateMessageDto } from './dto/update-message.dto';


@Injectable()
export class ChatService {
  constructor(

    @InjectRepository(Chat)
    private readonly chatRepository: Repository<Chat>,

    @InjectRepository(ChatMember)
    private readonly chatmemberRepository: Repository<ChatMember>,

    @InjectRepository(Message)
    private readonly messageRepository: Repository<Message>,

  ) {}
}
