import React from "react";

const PaymentTwo = () => {
  return (
    <div className="mt-4">
      <h1 className="text-[25px] font-bold tracking-wider">Payment</h1>
      <p className="text-gray-500">All transactions are secure and encrypted.</p>

      <form>
        <div className="mt-4 border border-gray-400 rounded-xl overflow-hidden">
          {/* COD */}
          <label className="flex items-center gap-2 px-5 py-3">
            <input type="radio" name="payment" required />
            Cash on Delivery (COD)
          </label>

          {/* Card */}
          <label className="flex items-center gap-2 px-5 py-3 border-t border-gray-400">
            <input type="radio" name="payment" required />
            Credit Card
          </label>

          {/* Card Details */}
          <div className="bg-[#F4F4F4] p-4 space-y-4">
            <input
              type="text"
              placeholder="Card Number"
              required
              className="w-full h-12 px-3 border rounded text-gray-500"
            />

            <div className="flex gap-4">
              <input
                type="date"
                required
                className="w-1/2 h-12 px-3 border rounded text-gray-500"
              />
              <input
                type="password"
                placeholder="Security Code"
                required
                className="w-1/2 h-12 px-3 border rounded text-gray-500"
              />
            </div>

            <input
              type="text"
              placeholder="Name on Card"
              required
              className="w-full h-12 px-3 border rounded text-gray-500"
            />

            <label className="flex items-center gap-2 text-sm text-gray-500">
              <input type="checkbox" className="accent-black" />
              Use shipping address as billing address
            </label>
          </div>
        </div>

        <button
          type="submit"
          className="w-full h-12 mt-4 mb-8 bg-[#181818] text-white font-bold rounded-lg uppercase"
        >
          Pay Now
        </button>
      </form>

      <hr className="mb-6" />
    </div>
  );
};

export default PaymentTwo;
