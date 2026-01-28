import React from 'react'
import PaymentDelivery from './PaymentDelivery'
import PaymentTwo from './PaymentTwo'
import PaymentContact from './PaymentContact'

const PaymentLeft = () => {
  return (
    <div className='min-h-[100vh] mt-[40px] w-full xl:mt-0 xl:w-[70%] pl-[10px] xl:pl-[150px] pr-[30px]' >
        <PaymentContact />
        <PaymentDelivery />
        <PaymentTwo />
    </div>
  )
}

export default PaymentLeft