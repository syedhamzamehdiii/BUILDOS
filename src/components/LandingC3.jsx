import React from 'react';

const LandingC3 = () => {
  // Card data
  const cards = [
    {
      role: 'For Clients',
      tagline: 'Build your dream home or commercial project from anywhere',
      features: [
        'Access verified contractors instantly',
        'Secure milestone-based payments',
        '24/7 project monitoring dashboard',
        'Real-time communication tools',
      ],
      buttonText: 'Start a Project',
      icon: (
        // Client Icon (User Group)
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 19.5a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.58-7.499-1.638z" />
        </svg>
      ),
    },
    {
      role: 'For Contractors',
      tagline: 'Grow your business with verified project opportunities',
      features: [
        'Access to diaspora clientele',
        'Guaranteed payment protection',
        'Professional reputation building',
        'Project management tools',
      ],
      buttonText: 'Join as Contractor',
      icon: (
        // Contractor Icon (Shield)
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      role: 'For Transport Partners',
      tagline: 'Expand your logistics business in construction',
      features: [
        'Consistent delivery contracts',
        'GPS tracking integration',
        'Verified client network',
        'Competitive pricing tools',
      ],
      buttonText: 'Partner With Us',
      icon: (
        // Transport Icon (Cursor/Delivery)
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5l-3 3m0 0l-3-3m3 3V1c0-1.105.895-2 2-2h1c1.105 0 2 .895 2 2v10.5m-6-1.5a.75.75 0 01.75-.75h.75a.75.75 0 01.75.75v.75a.75.75 0 01-.75.75h-.75a.75.75 0 01-.75-.75v-.75zM15 10.5a.75.75 0 01.75-.75h.75a.75.75 0 01.75.75v.75a.75.75 0 01-.75.75h-.75a.75.75 0 01-.75-.75v-.75z" />
        </svg>
      ),
    },
  ];

  return (
    // Section ka background dark blue hai, jaisa ki image mein hai
    <section className="bg-[#0F172A] text-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Tagline */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Join BuildOS Today
          </h2>
          <p className="text-xl sm:text-2xl font-medium text-gray-300">
            Whether you're building, contracting, or transporting—we have a place for you
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-[#1E293B] p-6 rounded-xl shadow-lg flex flex-col justify-between 
                         transform transition-all duration-300
                         cursor-pointer border-2 border-transparent hover:border-[#2563EB] hover:scale-[1.01]"
            >
              {/* Icon and Role */}
              <div>
                {/* Icon Container (Blue square with rounded corners) */}
                <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-[#2563EB] text-white mb-6 p-2">
                  {card.icon}
                </div>
                
                {/* Role and Tagline */}
                <h2 className="text-2xl font-bold mb-2">
                  {card.role}
                </h2>
                <p className="text-gray-300 mb-6">
                  {card.tagline}
                </p>

                {/* Features List */}
                <ul className="space-y-3 mb-8">
                  {card.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-sm">
                      {/* Green Checkmark Icon */}
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="#34D399" className="w-5 h-5 flex-shrink-0 mt-0.5 mr-2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <button
                className="w-full text-center bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold py-3 rounded-lg transition-colors duration-200"
              >
                {card.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LandingC3;