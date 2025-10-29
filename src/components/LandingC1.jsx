import React from 'react';

const LandingC1 = () => {
  // Feature boxes ka data
  const features = [
    {
      icon: ( // Shield icon
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.47-1.678 3.121a4.502 4.502 0 01-1.453 1.164L16.25 21l-2.828-2.828c-.404-.404-.901-.689-1.453-.872A6.471 6.471 0 0012 18.75a6.47 6.47 0 00-4.07-.872c-.552.183-1.05.468-1.453.872L3.75 21l-.872-3.375A4.502 4.502 0 012.25 15.121C1.202 14.47 0 13.268 0 12c0-2.404 1.202-4.673 3.322-5.918 1.048-.65 2.25-.872 3.453-.872A6.47 6.47 0 0012 3.75a6.47 6.47 0 004.07.872c1.203 0 2.405.222 3.453.872C22.798 7.327 24 9.596 24 12z" />
        </svg>
      ),
      title: 'Verified Contractors',
      description: 'Every contractor is thoroughly vetted with verified credentials, licenses, and past project reviews.',
    },
    {
      icon: ( // Lock icon
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
        </svg>
      ),
      title: 'Milestone-Based Payments',
      description: 'Your funds are secured in escrow and released only when project milestones are verified and approved.',
    },
    {
      icon: ( // Truck/Delivery icon
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 011.5-1.5h2.25a1.5 1.5 0 011.5 1.5m-4.5 0h7.5m-7.5 0H9.75m7.5-9H10.5a2.25 2.25 0 00-2.25 2.25v4.5a2.25 2.25 0 002.25 2.25h3.75ZM18 10.5a.75.75 0 01.75-.75h.75a.75.75 0 01.75.75v.75a.75.75 0 01-.75.75h-.75a.75.75 0 01-.75-.75v-.75ZM6 10.5a.75.75 0 01.75-.75h.75a.75.75 0 01.75.75v.75a.75.75 0 01-.75.75h-.75a.75.75 0 01-.75-.75v-.75Z" />
        </svg>
      ),
      title: 'Transport & Delivery',
      description: 'Partner logistics companies ensure your materials arrive safely and on time, with real-time GPS tracking.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#0F172A] text-white">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Heading Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
            Everything You Need to Build with Confidence
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
            From contractor verification to secure payments and logistics, we've got you covered.
          </p>
        </div>

        {/* Feature Boxes Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-[#1E293B] p-8 rounded-xl shadow-lg
                         hover:shadow-2xl hover:scale-105 transition-all duration-300
                         cursor-pointer border border-transparent hover:border-[#2563EB]" // Hover border effect added
            >
              <div className="flex items-center justify-center w-14 h-14 rounded-full bg-[#2563EB] text-white mb-6">
                {feature.icon}
              </div>
              <h2 className="text-2xl font-bold mb-3">
                {feature.title}
              </h2>
              <p className="text-gray-300 text-lg">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </main>
    </div>

  );
};

export default LandingC1;
