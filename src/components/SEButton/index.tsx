import React, { ReactNode } from 'react';
import { Button, ButtonProps } from "@mui/material";
import './styles.scss';

interface SEButtonProps extends ButtonProps {
  children?: ReactNode;
}

const SEButton: React.FC<SEButtonProps> = ({ children, ...props }) => {
  return (
    <Button
      className='se-button'
      sx={{ color: "#363738" }}
      style={{ borderRadius: '0px !important' }}
      {...props}
    >
      {children}
    </Button>
  );
};

export default SEButton;
