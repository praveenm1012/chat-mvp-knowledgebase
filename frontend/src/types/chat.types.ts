
export interface Chat {
  id: number;

  id: uuid;

  type: varchar;

  name?: varchar;

  created_at: timestamp;

  createdAt: string;
  updatedAt: string;
}

export interface CreateChatDto {


  id: uuid;



  type: varchar;





  created_at: timestamp;


}

export interface UpdateChatDto {

  id?: uuid;

  type?: varchar;

  name?: varchar;

  created_at?: timestamp;

}


export interface ChatMember {
  id: number;

  id: uuid;

  chat_id: uuid;

  user_id: uuid;

  joined_at: timestamp;

  createdAt: string;
  updatedAt: string;
}

export interface CreateChatMemberDto {


  id: uuid;



  chat_id: uuid;



  user_id: uuid;



  joined_at: timestamp;


}

export interface UpdateChatMemberDto {

  id?: uuid;

  chat_id?: uuid;

  user_id?: uuid;

  joined_at?: timestamp;

}


export interface Message {
  id: number;

  id: uuid;

  chat_id: uuid;

  sender_id: uuid;

  content: text;

  created_at: timestamp;

  createdAt: string;
  updatedAt: string;
}

export interface CreateMessageDto {


  id: uuid;



  chat_id: uuid;



  sender_id: uuid;



  content: text;



  created_at: timestamp;


}

export interface UpdateMessageDto {

  id?: uuid;

  chat_id?: uuid;

  sender_id?: uuid;

  content?: text;

  created_at?: timestamp;

}

