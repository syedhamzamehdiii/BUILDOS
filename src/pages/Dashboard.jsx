import React from 'react';
import Navbar from '../shared/Navbar';

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-[#0F172A] text-white">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Welcome to BuildOS Dashboard</h1>
          <p className="text-xl text-gray-300 mb-8">Manage your construction projects efficiently</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#1E293B] p-6 rounded-xl shadow-lg">
              <h2 className="text-2xl font-bold mb-4">Projects</h2>
              <p className="text-gray-300">View and manage your ongoing projects</p>
            </div>
            <div className="bg-[#1E293B] p-6 rounded-xl shadow-lg">
              <h2 className="text-2xl font-bold mb-4">Bids</h2>
              <p className="text-gray-300">Check bids from contractors</p>
            </div>
            <div className="bg-[#1E293B] p-6 rounded-xl shadow-lg">
              <h2 className="text-2xl font-bold mb-4">Payments</h2>
              <p className="text-gray-300">Manage escrow payments</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
