import React, { useEffect } from 'react'
import CartProductImages from '../Components/CartProductImages'
import CartMidImages from "../Components/CartMidImages"
import CartProductInfo from '../Components/CartProductInfo'
import { useLocation } from 'react-router-dom'
const AddtoCart = () => {
  const { state } = useLocation()
    console.log(state)
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [])
  
  return (
    <div className="min-h-[100vh]  gap-[10px] w-[100%] mt-[100px] flex-col lg:gap-[70px] lg:flex-row flex justify-center  px-6">

      {/* LEFT – Sticky */}
        <CartProductImages info={[state]} />

      {/* MIDDLE – Scrollable */}
        <CartMidImages info={[state]} />

      {/* RIGHT – Sticky */}
  
        <CartProductInfo info={state} />

    </div>

  )
}

export default AddtoCart
