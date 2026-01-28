import React from 'react'
import PaymentLeft from '../Components/PaymentLeft'
import PaymentRight from '../Components/PaymentRight'
import { useEffect } from 'react'

const PaymetProduct = () => {
    useEffect(() => {
            window.scrollTo(0, 0);
          }, [])
  return (
    <div  className='min-h-full w-full flex-col-reverse  lg:flex-row flex items-start justify-end mt-[100px] bg-white'>
        <PaymentLeft/>
        <PaymentRight />
    </div>
  )
}

export default PaymetProduct