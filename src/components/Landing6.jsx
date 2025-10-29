import React from 'react';

const LandingC6 = () => {

  const stats = [
    {
      label: 'Projects Completed',
      value: '250+', // Example value
      barWidth: 'w-3/5', // Dummy width for visualization
    },
    {
      label: 'Verified Contractors',
      value: '500+', // Example value
      barWidth: 'w-4/5', // Dummy width for visualization
    },
    {
      label: 'Success Rate',
      value: '99.9%', // Example value
      barWidth: 'w-full', // Dummy width for visualization
    },
  ];

  return (
    // Section ka background dark blue hai, jaisa ki image mein hai
    <section className="bg-[#0F172A] text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="flex flex-col p-4 rounded-xl text-center"
            >
              {/* Stat Bar (Image mein yehi main element hai) */}
              <div className="relative h-24 bg-[#1E293B] rounded-lg mb-4 flex items-end overflow-hidden">
                {/* Blue Bar showing progress (ya sirf solid blue bar jaisa image mein hai) */}
                <div 
                  // Image mein bar ka color dark blue hai, maine uske liye [1D4ED8] use kiya hai
                  className={`h-full bg-[#1D4ED8] rounded-lg transition-all duration-500`}
                  // Agar aapko progress dikhana hai to 'style' attribute use kar sakte hain
                  // Maine yahan 'w-full' ya 'w-3/5' jaise classes use kiye hain
                  style={{ width: stat.barWidth === 'w-full' ? '100%' : stat.barWidth === 'w-4/5' ? '80%' : '60%' }}
                >
                  {/* Agar aap value bar ke andar dikhana chahte hain */}
                  {/* <span className="absolute inset-0 flex items-center justify-center text-white text-3xl font-bold">
                    {stat.value}
                  </span> */}
                </div>
              </div>

              {/* Label */}
              <p className="text-lg font-semibold text-gray-300">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LandingC6;