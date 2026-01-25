import React, { ReactNode } from 'react';
import { Button, ButtonProps } from "@mui/material";
import './styles.scss';

type SEButtonProps = ButtonProps & {
  children?: ReactNode;
  href?: string;
  target?: string;
};

const SEButton: React.FC<SEButtonProps> = ({ children, ...props }) => {
  return (
    <Button
      component={props.href ? 'a' : 'button'}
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
