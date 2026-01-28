import React from "react";

const PaymentDelivery = () => {
  return (
    <div className="mt-5">
      <h1 className="text-[25px] font-bold tracking-wider">Delivery</h1>

      <form className="space-y-4 mt-4">
        <select className="w-full h-12 px-3 border rounded">
          <option value="" disabled>
            Country Name
          </option>
          <option value="Pakistan">Pakistan</option>
        </select>

        <div className="flex gap-4">
          <input
            type="text"
            placeholder="First Name"
            className="w-1/2 h-12 px-3 border rounded text-gray-500"
          />
          <input
            type="text"
            placeholder="Last Name"
            className="w-1/2 h-12 px-3 border rounded text-gray-500"
          />
        </div>

        <input
          type="text"
          placeholder="Address"
          className="w-full h-12 px-3 border rounded text-gray-500"
        />
        <input
          type="text"
          placeholder="Appartment, suit, etc. (optional)"
          className="w-full h-12 px-3 border rounded text-gray-500"
        />

        <div className="flex gap-4">
          <input
            type="text"
            placeholder="City"
            className="w-1/2 h-12 px-3 border rounded text-gray-500"
          />
          <input
            type="text"
            placeholder="Postal code (optional)"
            className="w-1/2 h-12 px-3 border rounded text-gray-500"
          />
        </div>

        <input
          type="tel"
          placeholder="number"
          className="w-full h-12 px-3 border rounded text-gray-500"
        /> 
      </form>

      <label className="flex items-center gap-2 mt-2 text-gray-500">
        <input type="checkbox" className="w-4 h-4 accent-black" />
        Email me with news and offers
      </label>

      <h2 className="text-[18px] font-bold mt-5 mb-1">Shipping method</h2>
      <input
        type="text"
        placeholder="Local Delivery"
        className="w-full h-12 px-3 border rounded mb-3"
      />
    </div>
  );
};

export default PaymentDelivery;
