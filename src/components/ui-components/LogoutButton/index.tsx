import React from 'react';
import './styles.scss';
import Cookies from 'js-cookie';
import { useAuth0 } from "@auth0/auth0-react";

const LogoutButton: React.FC = () => {
  const { logout } = useAuth0();

  const handleLogout = (): void => {
    logout();
    Cookies.remove('se-token');
  };

  return (
    <div onClick={handleLogout} className='logout_outer'>
      <div className='logout_inner'>LOGOUT</div>
    </div>
  );
};

export default LogoutButton;
