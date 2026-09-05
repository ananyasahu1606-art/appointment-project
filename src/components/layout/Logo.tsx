const Logo = ({ variant: _variant = 'dark' }: { variant?: 'dark' | 'light' }) => {
  
  return (
    <img 
      src="/logo.webp" 
      alt="TrueNorth Group Logo" 
      style={{ height: '60px', width: 'auto', objectFit: 'contain', display: 'block' }} 
    />
  );
};

export default Logo;
