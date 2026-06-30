import React from 'react';
import Seta from '../assets/th.jpeg';
import MictSeta from '../assets/mictseta.jpeg';
import Cisco from '../assets/cisco.jpeg';
import OIP from '../assets/OIP.jpeg';
import Comptia from '../assets/comptia.webp'
import ServiceSeta from '../assets/ServiceSeta.jpeg'

const Partners = () => {
  const logos = [Seta, MictSeta, Cisco, OIP, Comptia, ServiceSeta];

  return (
    <div className='w-full'>
      <div className='flex flex-wrap justify-center sm:justify-between items-center gap-10 opacity-50 grayscale hover:opacity-100 transition-opacity duration-700'>
        {logos.map((logo, index) => (
          <div key={index} className='flex-shrink-0'>
            <img 
              src={logo} 
              alt='Institutional Partner' 
              className='h-10 md:h-14 w-auto object-contain mix-blend-multiply' 
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Partners;
