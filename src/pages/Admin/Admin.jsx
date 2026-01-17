import React from 'react';
import s from './Admin.module.css';
import { AdminSidebar } from 'components/AdminSidebar/AdminSidebar';
import { Outlet } from 'react-router-dom';

export const Admin = () => {
  return (
    <div className={s.container}>
      <AdminSidebar />
      <section className={s.content}>
        <Outlet />
      </section>
    </div>
  );
};
