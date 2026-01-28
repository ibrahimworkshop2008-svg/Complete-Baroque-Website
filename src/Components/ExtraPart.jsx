import React from 'react'
import { useContext } from 'react'
import ProductContext from '../Context/ProductContext'
const ExtraPart = () => {
   const {cart} = useContext(ProductContext)

  return (
    <div className='flex'>
         {cart.map((item, index) => (
        <div  key={index} className="relative cursor-pointer group">
          <div className="top-[10px] z-10 absolute  left-[20px] text-[#000000a8] w-[35px] flex items-center rounded-[50%] justify-center h-[35px] bg-white text-[25px]"><i className="ri-poker-hearts-line"></i></div>
           
          <div className="relative overflow-hidden group" >

          <img
            src={item.image}
            className="w-full h-[600px] object-top object-cover transition-opacity duration-300 opacity-100 "
          />
         
           <div className="icon  h-[40px] w-[40px] rounded-sm bg-white flex items-center justify-center group-hover:bottom-[20px]  transition-all absolute bottom-[-40px] right-[15px]">
          <i className=" ri-add-line text-black icon-hover:rotate-90 text-[20px]" ></i>
          </div>
          </div>
          
          <div className="mt-4 text-center">
            <h3 className="tracking-wider text-[16px] text-gray-600">
              {item.title}
            </h3>
            <p className="font-semibold text-[#ff6d85]">{item.price}</p>
            <span className="text-[14px] tracking-wider">WINTER</span>
          </div>
        </div>
      ))}
    </div>
  )
}

export default ExtraPart