import React from 'react'

const PaymentContact = () => {
  return (
    <div>
        
       <div className='flex items-center justify-between '>
        <h1 className='text-[25px] font-[700] tracking-wider'>Contact</h1>
        <h4 className='underline'>Sign in</h4>
       </div>
       <input type="email" placeholder='Email' className='w-[100%] py-2 pl-2 border-[1px] border-[#80808081] rounded' />
       <div className='flex items-center gap-2 mt-2'>
       <input type="checkbox"  className="w-4 h-4 accent-black "/>
       <h2 className='text-[15px] text-[grey]'>Email me with news and offers</h2>
       </div>
       <div className='w-[100%] pb-2 min-h-[18vh] bg-[#F5F5F5] border-[0.7px] border-[#776c6c59] rounded-[5px] mt-5 pl-3 pt-3'>
         <h1 className='text-[14px] font-[700]'>International Website</h1>
         <p className='mt-1 mb-3 '>To deliver products outside of Pakistan visit our International Website:</p>
         <a href="https://baroque.com.pk" className='underline text-[15px]'>https://baroque.com.pk</a>
       </div>
    </div>
  )
}

export default PaymentContact