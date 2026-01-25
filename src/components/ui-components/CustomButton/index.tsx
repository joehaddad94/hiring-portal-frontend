import React, { ReactNode } from 'react';
import { Button, ButtonProps } from "@mui/material";
import './styles.scss';

interface CustomButtonProps extends ButtonProps {
  children?: ReactNode;
  className?: string;
}

const CustomButton: React.FC<CustomButtonProps> = ({ children, className, ...props }) => {
  return (
    <Button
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
