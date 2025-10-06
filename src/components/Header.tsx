import { useState, useEffect } from 'react';
import GradientText from './GradientText';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[rgba(17,14,35,0.95)] backdrop-blur-[10px] shadow-[0_4px_20px_rgba(168,85,247,0.1)]' : ''
      }`}
    >
      <div className="container mx-auto px-6 py-5">
        <div className="flex justify-between items-center">

<GradientText colors={['#a855f7', '#ec4899', '#3b82f6']} 
className="text-2xl font-extrabold tracking-widest !mx-0 !max-w-none">
  ASPERA
</GradientText>

          <nav className="hidden md:flex items-center space-x-10 text-gray-300">
            <a href="#home" className="hover:text-white transition-colors">
              Главная
            </a>
            <a href="#about" className="hover:text-white transition-colors">
              О нас
            </a>
            <a href="#projects" className="hover:text-white transition-colors">
              Проекты
            </a>
            <a href="#team" className="text-white font-semibold border-b-2 border-purple-500 pb-1">
              Команда
            </a>
          </nav>
          
          <div className="flex items-center space-x-1 border border-gray-700 rounded-full p-1 text-sm">
            <button className="bg-white text-black rounded-full px-3 py-1 font-semibold">
              RU
            </button>
            <button className="text-gray-400 px-3 py-1 hover:text-white">
              EN
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
