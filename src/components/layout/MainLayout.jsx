import React from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import Chatbot from './Chatbot';

const MainLayout = ({ children }) => {
  return (
    <div className="flex bg-[#fbfbfb] min-h-screen">
      <Sidebar />
      <div className="flex-1 ml-[400px] flex flex-col">
        <Navbar />
        <main className="flex-1 px-8 py-6 overflow-y-auto">
          {children}
        </main>
        <Chatbot />
      </div>
    </div>
  );
};

export default MainLayout;
