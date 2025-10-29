import React from 'react';

// Star icon ke liye SVG
const LandingC5 = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-yellow-500 inline-block mr-0.5">
    <path fillRule="evenodd" d="M10.788 3.21c.448-1.284 2.155-1.284 2.603 0l1.397 3.982c.21.603.955.856 1.512.63l4.314-1.637c1.192-.452 2.19 1.157 1.258 2.308l-2.736 3.018c-.524.577-.84 1.37-.84 2.222v2.102c0 1.345-1.085 2.43-2.43 2.43H9.43c-1.345 0-2.43-1.085-2.43-2.43v-2.102c0-.852-.316-1.645-.84-2.222l-2.736-3.018c-.932-1.151.066-2.76 1.258-2.308l4.314 1.637c.557.223 1.302-.03 1.512-.63l1.397-3.982z" clipRule="evenodd" />
  </svg>
);

const TestimonialSection = () => {
  // Testimonials ka data
  const testimonials = [
    {
      name: 'Kwame Osei',
      role: 'Client from London',
      quote: "I built my dream home in Ghana without stepping foot there. BuildOS made everything transparent and stress-free.",
      // Image source ko yahan provide karna hoga (agar aapke paas URL hai)
      avatar: 'https://via.placeholder.com/150/0000FF/FFFFFF?text=KO', 
    },
    {
      name: 'Amara Nwosu',
      role: 'Client from USA',
      quote: "The milestone payment system gave me peace of mind. I always knew exactly where my money was going.",
      avatar: 'https://via.placeholder.com/150/FF0000/FFFFFF?text=AN', 
    },
    {
      name: 'David Chen',
      role: 'Contractor in Nigeria',
      quote: "BuildOS connected me with serious clients and guaranteed payments. My business has grown 3x in one year.",
      avatar: 'https://via.placeholder.com/150/008000/FFFFFF?text=DC',
    },
  ];

  return (
    // Section ka background dark blue hai, jaisa ki pichle sections mein tha
    <section className="bg-[#0F172A] text-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Heading and Subtitle */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-3">
            Trusted by Communities Worldwide
          </h2>
          <p className="text-lg sm:text-xl text-gray-400">
            See what our clients say about their BuildOS experience
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="bg-[#1E293B] p-8 rounded-xl shadow-lg flex flex-col justify-start"
            >
              {/* Profile/Avatar Section */}
              <div className="flex items-center mb-4">
                {/* Avatar removed, using initials instead */}
                <div className="w-14 h-14 rounded-full bg-[#2563EB] flex items-center justify-center text-white font-bold mr-4">
                  {t.name.split(' ').map(n => n[0]).join('')}
                </div>

                {/* Name and Role */}
                <div>
                  <h3 className="text-lg font-semibold">{t.name}</h3>
                  <p className="text-sm text-gray-400">{t.role}</p>
                </div>
              </div>

              {/* Rating (Five yellow stars) */}
              <div className="mb-4">
                {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
              </div>

              {/* Quote */}
              <p className="text-lg font-normal text-white italic">
                "{t.quote}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
};

export default LandingC5;
