import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useContext } from 'react';
import ProductContext from '../Context/ProductContext';
function Forthcradsect() {
    const {cart} = useContext(ProductContext)
    const navigate = useNavigate();

    function ViewPro() {
        navigate("/ViewProduct")
    }

      function PayPro() {
        navigate("/PaymentItem")
    }
    
    const parsePrice = (price) => {
  return parseFloat(price.replace(/,/g, ""));
};

const totalPrice = cart.reduce(
  (total, item) =>
    total + parsePrice(item.price) * (item.quantity || 1),
  0
);
localStorage.setItem("totalPrice", JSON.stringify(totalPrice))

    return (
        <div className='w-[100%]  min-h-[30vh] mt-4 px-6 flex flex-col justify-end items-start border-t-2 border-grey  border-t-2'>
            <h1 className='text-[grey]  bg-white tracking-wider mb-8'>Taxes and shipping calculated at checkout</h1>
            <div className='w-[100%]'>
                <button className='uppercase w-[100%] h-[40px] bg-[#181818] align-middle text-[white] text-[15px]  mt-3 mb-2' onClick={ViewPro} >VIEW CART</button>
                
                <button className='uppercase w-[100%] h-[40px] bg-[#181818] align-middle text-[white] text-[15px]  mt-0 mb-2' onClick={PayPro} >Checkout PKR {totalPrice.toLocaleString()}</button>

            </div>
        </div>
    )
}
 
export default Forthcradsect