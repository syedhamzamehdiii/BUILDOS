import React from 'react';

const LandingC4 = () => {
  // Core modules data
  const modules = [
    {
      title: 'Onboarding & Verification',
      description: 'Web signup/login with role selection. KYC and document uploads for contractors and transport partners. Admin vetting ensures trust.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      title: 'Projects & Bidding',
      description: 'Clients create projects with scope, budget, and plans. Contractors submit quotes, and clients select with admin guidance.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
        </svg>
      ),
    },
    {
      title: 'Milestones & Progress',
      description: 'Track project stages from foundation to finishes. Contractors post updates and photos; clients approve to release payments.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 7.5L7.5 3m0 0L12 7.5M7.5 3v13.5m13.5 0L16.5 21m0 0L12 16.5m4.5 4.5V7.5" />
        </svg>
      ),
    },
    {
      title: 'Payments (Escrow)',
      description: 'Secure payments held in escrow. Released upon milestone approval, ensuring trust for all parties.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
        </svg>
      ),
    },
    {
      title: 'Transport & Delivery',
      description: 'Order deliveries, assign transport partners, track shipments, and capture proof of delivery for materials and equipment.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0V3.75a1.5 1.5 0 013 0v15zM15.75 18.75a1.5 1.5 0 01-3 0V3.75a1.5 1.5 0 013 0v15zM2.25 12.75h19.5M2.25 9.75h19.5M2.25 6.75h19.5" />
        </svg>
      ),
    },
  ];

  return (
    <section className="bg-[#0F172A] text-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Core Modules of BuildOS
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Our platform integrates essential features to streamline construction projects, from onboarding to delivery, ensuring a seamless experience for diaspora clients, contractors, and transport partners.
          </p>
        </div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {modules.map((module, index) => (
            <div
              key={index}
              className="bg-[#1E293B] p-6 rounded-xl shadow-lg flex flex-col justify-between
                         transform transition-all duration-300
                         cursor-pointer border-2 border-transparent hover:border-[#2563EB] hover:scale-[1.01]"
            >
              {/* Icon */}
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-[#2563EB] text-white mb-4">
                {module.icon}
              </div>

              {/* Title and Description */}
              <div>
                <h3 className="text-xl font-semibold mb-2">
                  {module.title}
                </h3>
                <p className="text-gray-300">
                  {module.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <button className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200">
            Get Started with BuildOS
          </button>
        </div>
      </div>
    </section>
  );
};

export default LandingC4;
