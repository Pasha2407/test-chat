import React from 'react';
import s from './ChatItem.module.css';

export const ChatItem = () => {
  return (
    <div className={s.item}>
      <div className={s.avatar}></div>
      <h1>Name</h1>
    </div>
  );
};
