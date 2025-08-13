import Navbar from "./Navbar";
import { useNavigate } from "react-router-dom";

const Landingpage = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-900 via-blue-900 to-gray-900 text-white font-sans">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <div className="flex flex-col items-center text-center mt-20 px-6">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Financial Future for Global
          <br /> Digital Professionals
        </h1>
        <p className="mt-4 text-gray-300 max-w-xl">
          Finansi is the platform that helps leading tech companies store, move,
          and lend money. Unlock new revenue streams and delight your customers.
        </p>

        {/* Buttons */}
        <div className="flex space-x-4 mt-8">
          <button className="bg-lime-400 text-black font-medium px-6 py-3 rounded-full hover:bg-lime-300">
            Get Started →
          </button>
          <button onClick={() => navigate('/summarize')} className="bg-gray-800 text-gray-200 px-6 py-3 rounded-full hover:bg-gray-700">
            Read Documentation
          </button>
        </div>
      </div>
    </div>
  );
};

export default Landingpage;
