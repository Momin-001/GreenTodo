import React from 'react';
import { useNavigate } from 'react-router-dom';
import Nav from '../components/Navbar';

function Home() {
  const navigate = useNavigate();
  return (
    <>
    <Nav/>
    <div className="min-h-[85vh] bg-gradient-to-br from-green-100 to-white flex flex-col items-center justify-center text-green-900 px-4">
      <div className="text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4 tracking-tight">
          Welcome to <span className="text-green-600">GreenTodo</span>
        </h1>
        <p className="text-lg md:text-xl mb-8 text-green-800 max-w-xl mx-auto">
          Organize your life beautifully. Create tasks, stay productive, and achieve more every day.
        </p>
        <div className="flex justify-center space-x-4">
          <button
            onClick={() => navigate('/todo')}
            className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg shadow-lg transition-transform transform hover:scale-105"
          >
            Get Started
          </button>
          <button
           onClick={() => navigate('/about')}
           className="bg-white hover:bg-green-50 border border-green-500 text-green-600 font-semibold px-6 py-3 rounded-lg shadow transition-transform transform hover:scale-105">
            Know More
          </button>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] rotate-180">
        <svg
          className="relative block w-[calc(100%+1.3px)] h-[150px]"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 1200 120"
        >
          <path
            d="M321.39,56.19C207.53,93.74,104.4,126.28,0,114.72V0H1200V27.35
             C1032.07,98.1,841.59,126.85,668.36,89.27
             C552.43,63.82,443.16,18.68,321.39,56.19Z"
            fill="#a5d6a7"
          ></path>
        </svg>
      </div>
    </div>
    </>

  );
}

export default Home;
