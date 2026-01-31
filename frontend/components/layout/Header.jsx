@"
import React from 'react';

const Header = () => {
  return (
    <header className='bg-orange-500 text-white p-4'>
      <h1 className='text-2xl font-bold'>🎯 Pallishree - Gamified Learning</h1>
      <p className='text-sm'>For Rural Education in Odisha</p>
    </header>
  );
};

export default Header;
"@ | Out-File -FilePath "components/layout/Header.jsx" -Encoding UTF8