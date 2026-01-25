import React, { ReactNode } from 'react';
import { Button, ButtonProps } from "@mui/material";
import './styles.scss';

type CustomButtonProps = ButtonProps & {
  children?: ReactNode;
  className?: string;
  href?: string;
  target?: string;
};

const CustomButton: React.FC<CustomButtonProps> = ({ children, className, ...props }) => {
  return (
    <Button
      component={props.href ? 'a' : 'button'}
      className={className}
      sx={{ color: "#363738" }}
      style={{ borderRadius: '0px !important' }}
      {...props}
    >
      {children}
    </Button>
  );
};

export default CustomButton;
