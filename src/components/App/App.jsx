import { Admin } from 'pages/Admin/Admin';
import { Chats } from 'pages/Chats/Chats';
import { MyProfile } from 'pages/MyProfile/MyProfile';
import { Welcome } from 'pages/Welcome/Welcome';
import React, { useEffect } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';

export const App = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === '/admin') {
      navigate('/admin/chats');
    }
  }, [navigate, location]);

  return (
    <div>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/admin" element={<Admin />}>
          <Route path="my-profile" element={<MyProfile />} />
          <Route path="chats" element={<Chats />} />
        </Route>
        <Route path="*" element={<Welcome />} />
      </Routes>
    </div>
  );
};
