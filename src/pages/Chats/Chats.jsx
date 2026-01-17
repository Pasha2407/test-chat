import React from 'react';
import s from './Chats.module.css';
import { ChatList } from 'components/ChatList/ChatList';

export const Chats = () => {
  return (
    <div className={s.container}>
      <ChatList />
    </div>
  );
};
