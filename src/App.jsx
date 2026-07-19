import React, { useState } from 'react'
import SunImage from './assets/sun2.png'
import MoonImage from './assets/moon2.png'

const App = () => {
  const [theme, setTheme] = useState('light')
   // matches your screenshot default

   const isLight = theme === 'light';


  return (
    <div className={`flex flex-col h-screen justify-center items-center text-center gap-2 transition-colors duration-300 ${
      isLight ? 'bg-white' : 'bg-black'
    }`}>

      <div>
        <img className='h-32' src={isLight ? SunImage : MoonImage} alt={theme} />
      </div>

      <div>
        <h1 className={`font-bold text-3xl ${isLight ? 'text-black' : 'text-white'}`}>Choose a style</h1>
      </div>

      <div className='px-8'>
        <p className={isLight ? 'text-gray-400' : 'text-gray-500'}>Pop or subtle. Day or Night. Customize your Interface</p>
      </div>

      <div className='flex bg-gray-200 rounded-full p-1 mt-4'>
        <button
          onClick={() => setTheme('light')}
          className={`px-8 py-2 rounded-full font-semibold transition-colors duration-200 ${
            theme === 'light' ? 'bg-gray-700 text-white' : 'text-gray-500'
          }`}
        >
          Light
        </button>
        <button
          onClick={() => setTheme('dark')}
          className={`px-8 py-2 rounded-full font-semibold transition-colors duration-200 ${
            theme === 'dark' ? 'bg-gray-700 text-white' : 'text-gray-500'
          }`}
        >
          Dark
        </button>
      </div>

    </div>
  )
}

export default App