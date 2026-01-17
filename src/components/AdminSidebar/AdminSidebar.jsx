import React from 'react';
import s from './AdminSidebar.module.css';
import { NavLink } from 'react-router-dom';

export const AdminSidebar = () => {
  return (
    <div className={s.container}>
      <NavLink to="my-profile">Мій профіль</NavLink>
      <NavLink to="chats">Чати</NavLink>
      <NavLink to="/">Вийти</NavLink>
    </div>
  );
};
