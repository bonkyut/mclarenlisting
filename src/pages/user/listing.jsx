import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PrimaryButton from '../../components/ui/primarybutton';

// ---------------------------
// UPDATED MCLAREN MODELS (9 Cars → 3 Pages of Pagination)
// ---------------------------
const carFeatures = [
  {
    model: 'McLaren 720S',
    image: 'https://i.pinimg.com/1200x/af/f5/79/aff5793e3a122e87ea895fffee92ab58.jpg',
    description: 'A lightweight supercar engineered for extreme performance and aerodynamic efficiency.',
    price: 'P1,200,000',
  },
  {
    model: 'McLaren 765LT',
    image: 'https://i.pinimg.com/1200x/26/50/42/265042c0817d30b2b3cb3efcc62e3c52.jpg',
    description: 'Track-focused Longtail variant with enhanced power and reduced weight.',
    price: 'P1,450,000',
  },
  {
    model: 'McLaren GT',
    image: 'https://i.pinimg.com/1200x/06/3f/d0/063fd048554e905d87e0ecf417a512b1.jpg',
    description: 'A luxury grand tourer combining comfort with signature McLaren driving performance.',
    price: 'P950,000',
  },
  {
    model: 'McLaren Artura',
    image: 'https://i.pinimg.com/1200x/1a/98/85/1a988509b196fa7a6da96846cac0590f.jpg',
    description: 'McLaren’s next-gen hybrid supercar blending electrification with pure performance.',
    price: 'P1,300,000',
  },
  {
    model: 'McLaren Senna',
    image: 'https://i.pinimg.com/1200x/1c/63/e1/1c63e1fbff437e57e0ae8f158b1d8e24.jpg',
    description: 'A hypercar built for maximum track capability and unmatched aerodynamic control.',
    price: 'P2,500,000',
  },
  {
    model: 'McLaren P1',
    image: 'https://i.pinimg.com/1200x/7b/3e/07/7b3e07ffefbeda3054d7f7ab869381f4.jpg',
    description: 'Legendary hybrid hypercar delivering Formula 1-inspired performance.',
    price: 'P3,800,000',
  },
  {
    model: 'McLaren MP4-12C',
    image: 'https://i.pinimg.com/736x/d5/56/50/d55650dd132c512883fea3ad9a43f2dd.jpg',
    description: 'McLaren’s first modern production supercar with carbon-fiber construction.',
    price: 'P900,000',
  },
  {
    model: 'McLaren 600LT',
    image: 'https://i.pinimg.com/1200x/df/e1/26/dfe126c1b66053cde637239ac73aa0c8.jpg',
    description: 'Lightweight Longtail variant built for aggressive track performance.',
    price: 'P1,100,000',
  },
  {
    model: 'McLaren 675LT',
    image: 'https://i.pinimg.com/1200x/a3/1c/8d/a31c8d761aa8af8191a086fe3e935901.jpg',
    description: 'Extreme lightweight supercar with advanced aerodynamics and rapid acceleration.',
    price: 'P1,600,000',
  },
];

// ---------------------------
// CAR LISTING CARD
// ---------------------------
const CarListingCard = ({ car, onOrderClick }) => (
  <div
    className="group bg-gradient-to-br from-black via-gray-900 to-gray-800 rounded-2xl border border-orange-700/30 shadow-md hover:shadow-orange-500/40 overflow-hidden transform hover:-translate-y-2 hover:scale-[1.02] transition-all duration-700 ease-out animate-fadeInUp"
  >
    <div className="overflow-hidden relative">
      <img
        src={car.image}
        alt={car.model}
        className="w-full h-56 object-cover transform group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent group-hover:from-black/40 transition-all duration-700"></div>
    </div>

    <div className="p-6 text-white space-y-3">
      <h3 className="text-xl font-semibold tracking-wide bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 bg-clip-text text-transparent drop-shadow-md">
        {car.model}
      </h3>
      <p className="text-sm text-gray-300 leading-relaxed group-hover:text-white transition-colors duration-500">
        {car.description}
      </p>

      <div className="flex justify-between items-center pt-3 border-t border-orange-800/40">
        <span className="text-2xl font-bold bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 bg-clip-text text-transparent">
          {car.price}
        </span>
        <PrimaryButton
          text="Order"
          onClick={() => onOrderClick(car.model)}
          type="primary"
        />
      </div>
    </div>
  </div>
);

// ---------------------------
// MAIN LISTING PAGE
// ---------------------------
const ListingPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const carsPerPage = 3;
  const navigate = useNavigate();

  const handleOrder = (model) => {
    navigate(`/order?model=${encodeURIComponent(model)}`);
  };

  const filteredCars = carFeatures.filter((car) =>
    car.model.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const indexOfLastCar = currentPage * carsPerPage;
  const indexOfFirstCar = indexOfLastCar - carsPerPage;
  const currentCars = filteredCars.slice(indexOfFirstCar, indexOfLastCar);
  const totalPages = Math.ceil(filteredCars.length / carsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-gray-800 py-16 px-6 lg:px-20 xl:px-32 text-white relative overflow-hidden flex flex-col justify-between">

      {/* Animated background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,140,0,0.2),transparent_70%)] animate-pulseSlow"></div>

      {/* Top content */}
      <div>
        <div className="text-center mb-12 relative z-10 animate-fadeIn">
          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 bg-clip-text text-transparent drop-shadow-lg tracking-wide">
            Available McLarens
          </h1>
          <p className="text-gray-400 mt-3 text-base">
            Explore our curated McLaren supercar collection
          </p>
          <div className="mt-4 w-32 h-[2px] mx-auto bg-gradient-to-r from-orange-400 to-orange-600 rounded-full animate-glowLine"></div>
        </div>

        {/* Search bar */}
        <div className="max-w-md mx-auto mb-12 relative z-10 animate-fadeInUp">
          <div className="relative">
            <input
              type="text"
              placeholder="Search model..."
              className="w-full px-4 py-3 bg-black/70 backdrop-blur-md border border-orange-700/40 rounded-xl text-white text-sm focus:ring-2 focus:ring-orange-600/50 focus:border-orange-500 placeholder-gray-400 outline-none transition duration-300"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-4 top-2.5 text-gray-400 hover:text-orange-400 text-lg transition-colors"
              >
                ×
              </button>
            )}
          </div>
        </div>

        {/* Cars */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 relative z-10">
          {currentCars.length > 0 ? (
            currentCars.map((car, index) => (
              <CarListingCard key={index} car={car} onOrderClick={handleOrder} />
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500 animate-fadeIn">
              No cars found matching “{searchTerm}”.
            </p>
          )}
        </div>
      </div>

      {/* Pagination at the bottom */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-16 mb-10 space-x-3 animate-fadeInUp relative z-10">
          {[...Array(totalPages).keys()].map((number) => (
            <PrimaryButton
              key={number + 1}
              text={number + 1}
              onClick={() => paginate(number + 1)}
              type={currentPage === number + 1 ? 'primary' : 'outline'}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ListingPage;
