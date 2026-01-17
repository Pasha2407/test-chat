import React from 'react';
import s from './Welcome.module.css';
import { NavLink } from 'react-router-dom';

export const Welcome = () => {
  return (
    <div className={s.container}>
      <div className={s.welcome}>
        <h1>Вітаю</h1>
        <NavLink to="/admin">Перейти</NavLink>
      </div>
    </div>
  );
};
