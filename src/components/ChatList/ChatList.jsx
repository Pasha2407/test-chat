import React from 'react';
import s from './ChatList.module.css';
import { ChatItem } from 'components/ChatItem/ChatItem';

export const ChatList = () => {
  return (
    <div className={s.container}>
      <section className={s.search}>Пошук</section>
      <section className={s.list}>
        <ChatItem />
        <ChatItem />
        <ChatItem />
      </section>
    </div>
  );
};
