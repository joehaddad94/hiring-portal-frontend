import React, { ReactNode } from 'react';
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";

interface MainLayoutProps {
  children?: ReactNode;
}

const Main: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div>
      <Navbar />
      {children}
      <Footer />
    </div>
  );
};

export default Main;
