import React from 'react';
import { useNavigate } from 'react-router-dom';

import '../../App.css';
import Navbar from '../../components/ui/navbar';
import PrimaryButton from '../../components/ui/primarybutton';
import Card from '../../components/ui/card';

const LandingPage = () => {
  const navigate = useNavigate();

  const handleExplore = () => {
    navigate('/listing');
  };

  const handleOrder = () => {
    navigate('/order');
  };

  const features = [
    {
      icon: '⚙️',
      title: 'High Performance',
      description:
        'Find cars optimized for speed, handling, and thrilling driving experiences.',
    },
    {
      icon: '🛡️',
      title: 'Safety Certified',
      description:
        'Browse only vehicles that meet the highest international safety standards.',
    },
    {
      icon: '🔌',
      title: 'Electric & Hybrid',
      description:
        'Explore our latest selection of eco-friendly electric and hybrid vehicles.',
    },
  ];

  return (
    <>
      {/* Navbar */}
      <Navbar handleOrder={handleOrder} />

      {/* Hero Section */}
      <section
        className="relative w-full min-h-screen flex flex-col md:flex-row items-center justify-center px-6 py-20 lg:px-20 xl:px-32 text-white text-center md:text-left overflow-hidden transition-all duration-700 ease-out"
        style={{
          backgroundImage: `
            linear-gradient(to bottom right, rgba(0,0,0,0.65), rgba(10,20,40,0.65)),
            url('https://i.etsystatic.com/41340875/r/il/67b5eb/4715093007/il_1080xN.4715093007_e4o3.jpg')
          `,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {/* Subtle animation fade-in */}
        <div className="w-full md:w-3/4 lg:w-2/3 z-10 space-y-6 animate-fadeInUp">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight drop-shadow-2xl">
            Your Journey Starts with a{' '}
            <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent animate-pulse">
              Better Car
            </span>
          </h2>
          <p className="text-gray-300 text-base md:text-lg max-w-2xl mx-auto md:mx-0 leading-relaxed opacity-90 hover:opacity-100 transition-opacity">
            Discover the perfect vehicle for your lifestyle. High quality, great prices, and easy online ordering.
          </p>
          <div className="mt-6">
            <PrimaryButton text="Explore Cars →" onClick={handleExplore} />
          </div>
        </div>

        {/* Moving gradient overlay for dynamic feel */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/40 animate-gradientMove"></div>
      </section>

      {/* Features Section */}
      <section id="features" className="w-full min-h-screen py-24 bg-gradient-to-b from-gray-950 via-black to-blue-950 text-white flex items-center relative overflow-hidden">
        {/* Animated glow line */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-700 animate-slide"></div>

        <div className="w-full px-6 md:px-12 lg:px-20 xl:px-32 py-4">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent animate-fadeIn">
              Why Choose Our Cars
            </h3>
            <p className="text-gray-400 text-base md:text-lg">
              Reliability, performance, and cutting-edge technology in every model.
            </p>
          </div>

          <div className="grid w-full md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                onClick={handleExplore}
                className="group bg-gradient-to-b from-gray-900/70 to-gray-950/80 rounded-2xl p-8 border border-gray-800 hover:border-blue-500 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-[0_0_25px_rgba(59,130,246,0.3)] cursor-pointer"
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h4 className="text-xl font-semibold mb-2 group-hover:text-blue-400 transition-colors">
                  {feature.title}
                </h4>
                <p className="text-gray-400 group-hover:text-gray-200 transition-colors">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative w-full min-h-screen bg-gradient-to-r from-blue-900 via-blue-800 to-black text-white text-center flex flex-col justify-center items-center px-6 md:px-12 shadow-inner overflow-hidden">
        {/* Animated background glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.2),transparent_60%)] animate-pulseSlow"></div>

        <div className="max-w-3xl relative z-10 animate-fadeInUp">
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            Ready to Find Your{' '}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-600 bg-clip-text text-transparent">
              Dream Car?
            </span>
          </h3>
          <p className="mb-10 text-base md:text-lg text-blue-200">
            Start browsing our extensive catalog or place a custom order today.
          </p>
          <PrimaryButton
            text="Explore All Models"
            onClick={handleExplore}
            type="secondary"
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-black text-gray-400 text-center py-8 border-t border-blue-800 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500 to-transparent animate-slide"></div>
        <p className="text-sm z-10 relative">
          &copy; 2025{' '}
          <span className="text-blue-400 hover:text-blue-500 transition-colors">
            Kate Allyson Agoncillo
          </span>
          . All rights reserved.
        </p>
      </footer>
    </>
  );
};

export default LandingPage;
