// Updated Orange Theme + New Layout (McLaren Inspired)

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import PrimaryButton from '../../components/ui/primarybutton';

const AVAILABLE_CARS = [
'McLaren 720S',
'McLaren 765LT',
'McLaren GT',
'McLaren Artura',
'McLaren Senna',
'McLaren P1',
'McLaren MP4-12C',
'McLaren 600LT',
'McLaren 675LT',

];

const OrderPage = () => {
  const [searchParams] = useSearchParams();
  const modelFromUrl = searchParams.get('model');

  const [formData, setFormData] = useState({
    carModel: modelFromUrl || '',
    fullName: '',
    email: '',
    phone: '',
    address: '',
    paymentMethod: 'cash',
  });

  useEffect(() => {
    if (modelFromUrl) {
      setFormData((prev) => ({ ...prev, carModel: modelFromUrl }));
    }
  }, [modelFromUrl]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Order for ${formData.carModel || 'a vehicle'} has been placed!`);
    setFormData({
      carModel: '',
      fullName: '',
      email: '',
      phone: '',
      address: '',
      paymentMethod: 'cash',
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-neutral-900 to-orange-900 py-16 px-6 lg:px-20 xl:px-32 text-white">

      {/* Title */}
      <h1 className="text-5xl font-extrabold text-center mb-14 bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent drop-shadow-xl tracking-wide">
        McLaren Order Form
      </h1>

      {/* New split layout */}
      <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">

        {/* LEFT SIDE — INFO PANEL */}
        <div className="bg-gradient-to-br from-neutral-950 via-neutral-900 to-black p-8 rounded-3xl shadow-[0_0_45px_-12px_rgba(255,123,0,0.6)] border border-orange-700/30">
          <h2 className="text-3xl font-bold text-orange-400 mb-6">Car Selection</h2>

          <label className="block text-lg font-semibold text-orange-300 mb-2">
            Choose Your McLaren
          </label>
          <select
            id="carModel"
            name="carModel"
            value={formData.carModel}
            onChange={handleChange}
            required
            className="w-full p-3 rounded-xl bg-black/70 border border-orange-700/40 text-white focus:ring-2 focus:ring-orange-500 focus:border-orange-400 transition"
          >
            <option value="" disabled>-- Select a McLaren Model --</option>
            {AVAILABLE_CARS.map((car) => (
              <option key={car} value={car} className="bg-black text-white">{car}</option>
            ))}
          </select>

          {modelFromUrl && (
            <p className="text-sm text-orange-400 mt-2 italic">
              Pre-selected from the McLaren Listing Page
            </p>
          )}
        </div>

        {/* RIGHT SIDE — ORDER FORM */}
        <div className="bg-gradient-to-br from-neutral-950 via-neutral-900 to-black p-10 rounded-3xl border border-orange-700/30 shadow-[0_0_45px_-12px_rgba(255,123,0,0.6)]">
          <form onSubmit={handleSubmit} className="space-y-6">
            <h2 className="text-3xl font-bold text-orange-400 mb-4">Your Details</h2>

            {/* Full Name */}
            <div>
              <label className="block text-lg font-semibold text-orange-300 mb-2">Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
                className="w-full p-3 rounded-xl bg-black/70 border border-orange-700/40 text-white focus:ring-2 focus:ring-orange-500"
              />
            </div>

            {/* Email + Phone */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-lg font-semibold text-orange-300 mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full p-3 rounded-xl bg-black/70 border border-orange-700/40 text-white focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div>
                <label className="block text-lg font-semibold text-orange-300 mb-2">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full p-3 rounded-xl bg-black/70 border border-orange-700/40 text-white focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>

            {/* Address */}
            <div>
              <label className="block text-lg font-semibold text-orange-300 mb-2">Delivery Address</label>
              <textarea
                name="address"
                rows="3"
                value={formData.address}
                onChange={handleChange}
                required
                className="w-full p-3 rounded-xl bg-black/70 border border-orange-700/40 text-white focus:ring-2 focus:ring-orange-500"
              ></textarea>
            </div>

            {/* Payment */}
            <div>
              <span className="block text-lg font-semibold text-orange-300 mb-2">Payment Method</span>
              <div className="flex space-x-8">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cash"
                    checked={formData.paymentMethod === 'cash'}
                    onChange={handleChange}
                    className="h-5 w-5 text-orange-500"
                  />
                  <span>Cash on Delivery</span>
                </label>

                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={formData.paymentMethod === 'card'}
                    onChange={handleChange}
                    className="h-5 w-5 text-orange-500"
                  />
                  <span>Credit/Debit Card</span>
                </label>
              </div>
            </div>

            {/* Submit */}
            <div className="pt-4 text-center">
              <PrimaryButton text="Place McLaren Order" type="primary" />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default OrderPage;
