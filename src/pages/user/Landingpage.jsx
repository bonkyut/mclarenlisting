import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../App.css';
import Navbar from '../../components/ui/navbar';
import PrimaryButton from '../../components/ui/primarybutton';

// 🔹 McLaren car list
const carFeatures = [
  {
    model: 'McLaren 720S',
    image: 'https://www.mclaren.com/variants/720s-2023.jpg',
    description: 'Supercar with breathtaking performance and cutting-edge design.',
    price: 'P4,500,000',
  },
  {
    model: 'McLaren Artura',
    image: 'https://www.mclaren.com/variants/artura-2023.jpg',
    description: 'Hybrid supercar blending speed, efficiency, and technology.',
    price: 'P5,200,000',
  },
  {
    model: 'McLaren GT',
    image: 'https://www.mclaren.com/variants/gt-2023.jpg',
    description: 'Grand tourer combining comfort with McLaren performance.',
    price: 'P4,800,000',
  },
  {
    model: 'McLaren Senna',
    image: 'https://www.mclaren.com/variants/senna-2023.jpg',
    description: 'Track-focused hypercar with extreme aerodynamics and speed.',
    price: 'P10,000,000',
  },
];

const AVAILABLE_CARS = carFeatures.map((c) => c.model);

const LandingPage = () => {
  const navigate = useNavigate();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [formData, setFormData] = useState({
    carModel: '',
    fullName: '',
    email: '',
    phone: '',
    address: '',
    paymentMethod: 'cash',
  });

  const handleExplore = () => navigate('/listing');
  const handleOrder = () => navigate('/order');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Order for ${formData.carModel || 'a McLaren'} placed! We will contact you soon.`);
    setIsModalOpen(false);
    setFormData({
      carModel: '',
      fullName: '',
      email: '',
      phone: '',
      address: '',
      paymentMethod: 'cash',
    });
  };

  const handleOrderFromPanel = (model) => {
    setIsPanelOpen(false);
    navigate(`/order?model=${encodeURIComponent(model)}`);
  };

  const features = [
    { icon: '⚡', title: 'Extreme Performance', description: 'McLaren cars are engineered for speed, precision, and exhilarating drives.' },
    { icon: '🛡️', title: 'Advanced Safety', description: 'State-of-the-art safety systems to keep you secure at every ride.' },
    { icon: '🌱', title: 'Hybrid Innovation', description: 'Explore McLaren’s latest hybrid supercars combining efficiency with performance.' },
  ];

  return (
    <>
      <Navbar handleOrder={handleOrder} />

      {/* HERO */}
      <section
        className="relative w-full min-h-screen flex flex-col md:flex-row items-center justify-center px-6 py-24 md:py-20 lg:px-20 xl:px-32 text-white text-center md:text-left overflow-hidden transition-all duration-700 ease-out pb-32 md:pb-0"
        style={{
          backgroundImage: `
            linear-gradient(to bottom right, rgba(0,0,0,0.65), rgba(10,10,30,0.65)),
            url('https://www.mclaren.com/media/hero-background.jpg')
          `,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="w-full md:w-3/4 lg:w-2/3 z-10 space-y-6 animate-fadeInUp">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight drop-shadow-2xl">
            Experience the Thrill of{' '}
            <span className="bg-gradient-to-r from-orange-400 to-red-600 bg-clip-text text-transparent animate-pulse">
              McLaren
            </span>
          </h2>
          <p className="text-gray-300 text-base md:text-lg max-w-2xl mx-auto md:mx-0 leading-relaxed opacity-90">
            Discover McLaren’s finest supercars unmatched performance, design, and technology.
          </p>
          <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-4">
            <PrimaryButton text="Explore Cars →" onClick={handleExplore} />
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-6 py-3 bg-orange-700 hover:bg-orange-600 rounded-xl font-semibold transition-all shadow-md"
            >
              Open Modal
            </button>
            <button
              onClick={() => setIsPanelOpen(true)}
              className="px-6 py-3 bg-red-700 hover:bg-red-600 rounded-xl font-semibold transition-all shadow-md"
            >
              Open Side Panel
            </button>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="w-full min-h-screen py-24 bg-gradient-to-b from-black via-gray-900 to-red-950 text-white flex items-center">
        <div className="w-full px-6 md:px-12 lg:px-20 xl:px-32 py-4">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-orange-400 to-red-600 bg-clip-text text-transparent">
              Why Choose McLaren
            </h3>
            <p className="text-gray-400 text-base md:text-lg">
              Precision engineering, extreme performance, and cutting-edge design in every model.
            </p>
          </div>
          <div className="grid w-full md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                onClick={handleExplore}
                className="group bg-gradient-to-b from-gray-900/70 to-gray-950/80 rounded-2xl p-8 border border-gray-800 hover:border-orange-500 transition-all duration-500 transform hover:-translate-y-2 cursor-pointer"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h4 className="text-xl font-semibold mb-2">{feature.title}</h4>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODAL and SIDE PANEL remain the same, just with McLaren cars */}
      {/* ...copy the modal/panel code from your original component, it will work with updated carFeatures */}

    </>
  );
};

export default LandingPage;
