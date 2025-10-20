import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PrimaryButton from '../../components/ui/primarybutton';

const carFeatures = [
  {
    model: 'Lambow Red',
    image: 'https://images.augustman.com/wp-content/uploads/sites/6/2023/02/09095603/Lamborghini_one-offs.jpg',
    description: 'Reliable and fuel-efficient sedan for everyday use.',
    price: 'P255,000',
  },
  {
    model: 'Lambow Black',
    image: 'https://gearmoose.com/wp-content/uploads/2023/02/Lamborghini-Autentica-Roadster.jpg',
    description: 'Electric performance with cutting-edge technology.',
    price: 'P250,000',
  },
  {
    model: 'Lambow Grey',
    image: 'https://cdn.motor1.com/images/mgl/4JyZA/s1/lamborghini-aventador-lp-780-4-ultimae.jpg',
    description: 'Classic American power with bold, timeless design.',
    price: 'P300,000',
  },
  {
    model: 'Lambow White',
    image: 'https://cdn.motor1.com/images/mgl/OozxwY/s1/2024-lamborghini-aventador-successor-rendering.jpg',
    description: 'Rugged off-road performance meets iconic style.',
    price: 'P350,000',
  },
  {
    model: 'Lambow Ultra Black',
    image: 'https://www.carlabnews.com/wp-content/uploads/2022/06/Lamborghini-Huracan-STO-by-Novitec.jpeg',
    description: 'Hybrid innovation blending speed and sustainability.',
    price: 'P500,000',
  },
  {
    model: 'Lambow Green',
    image: 'https://pictures.topspeed.com/IMG/jpg/201808/2019-lamborghini-aventado-12.jpg',
    description: 'Luxury supercar built for precision and speed.',
    price: 'P550,000',
  },
];

const CarListingCard = ({ car, onOrderClick }) => (
  <div
    className="group bg-gradient-to-br from-gray-950 via-black to-violet-950 rounded-2xl border border-violet-700/20 shadow-md hover:shadow-violet-500/30 overflow-hidden transform hover:-translate-y-2 hover:scale-[1.02] transition-all duration-700 ease-out animate-fadeInUp"
  >
    <div className="overflow-hidden relative">
      <img
        src={car.image}
        alt={car.model}
        className="w-full h-56 object-cover transform group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100"
      />
      {/* subtle overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent group-hover:from-black/40 transition-all duration-700"></div>
    </div>

    <div className="p-6 text-white space-y-3">
      <h3 className="text-xl font-semibold tracking-wide bg-gradient-to-r from-violet-400 via-blue-400 to-blue-600 bg-clip-text text-transparent drop-shadow-md">
        {car.model}
      </h3>
      <p className="text-sm text-gray-400 leading-relaxed group-hover:text-gray-200 transition-colors duration-500">
        {car.description}
      </p>

      <div className="flex justify-between items-center pt-3 border-t border-violet-800/30">
        <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-violet-500 bg-clip-text text-transparent">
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
    <div className="min-h-screen bg-gradient-to-b from-black via-violet-950 to-blue-950 py-16 px-6 lg:px-20 xl:px-32 text-white relative overflow-hidden">
      {/* moving background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(124,58,237,0.2),transparent_70%)] animate-pulseSlow"></div>

      {/* Title */}
      <div className="text-center mb-12 relative z-10 animate-fadeIn">
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-blue-400 via-violet-500 to-blue-700 bg-clip-text text-transparent drop-shadow-lg tracking-wide">
          Available Cars
        </h1>
        <p className="text-gray-400 mt-3 text-base">
          Explore our curated car selection
        </p>
        <div className="mt-4 w-32 h-[2px] mx-auto bg-gradient-to-r from-blue-500 to-violet-500 rounded-full animate-glowLine"></div>
      </div>

      {/* Search */}
      <div className="max-w-md mx-auto mb-12 relative z-10 animate-fadeInUp">
        <div className="relative">
          <input
            type="text"
            placeholder="Search model..."
            className="w-full px-4 py-3 bg-gray-900/70 backdrop-blur-md border border-violet-800/40 rounded-xl text-white text-sm focus:ring-2 focus:ring-violet-600/50 focus:border-violet-500 placeholder-gray-400 outline-none transition duration-300"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-4 top-2.5 text-gray-400 hover:text-violet-400 text-lg transition-colors"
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

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-12 space-x-3 animate-fadeInUp">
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
