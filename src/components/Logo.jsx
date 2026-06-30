import React from 'react';
import logo from '../assets/logo.png'; 

const Logo = () => {
  return (
    <div className='logo h-16 w-20 md:h-24 md:w-28 flex items-center justify-center'>
      <img src={logo} alt='logo' className='h-12 md:h-20 w-auto object-contain' />
    </div>
  );
};

export default Logo;