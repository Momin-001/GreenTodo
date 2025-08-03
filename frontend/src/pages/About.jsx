import { useNavigate } from 'react-router-dom';
import Nav from '../components/Navbar';

function About() {
  const navigate = useNavigate();
  return (
    <>
    <Nav/>

    <div className="min-h-[85vh] bg-gradient-to-br from-green-100 to-white flex flex-col justify-between">
      {/* Main Section */}
      <main className="flex flex-col items-center justify-center flex-1 text-center text-green-900 px-6">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4">About <span className="text-green-600">GreenTodo</span></h1>
        <p className="text-lg md:text-xl max-w-3xl mb-6">
          GreenTodo is a simple and powerful task management app built with React and Django.
          Our mission is to help you stay organized, reduce mental load, and accomplish more —
          all while keeping the interface clean, fast, and accessible.
        </p>
        <p className="text-md text-green-800 max-w-xl mb-8">
          Whether you're planning your day, managing a project, or building healthy habits,
          GreenTodo adapts to your workflow so you can focus on what matters.
        </p>
                <div className="flex justify-center space-x-4">
          <button
            onClick={() => navigate('/')}
            className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg shadow-lg transition-transform transform hover:scale-105"
          >
           ← Back
          </button>
        </div>
      </main>
    </div>
</>

  );
}

export default About;
