import React from 'react'
import CheckOutSecond from "../Components/CheckOutSecond"
import CheckOUtThird from "../Components/CheckOutThird"
import { useEffect } from 'react'
function Forthpage({ hide }) {
      useEffect(() => {
        window.scrollTo(0, 0);
      }, [])
      
    return (
        <div className='h-full overflow-hidden   w-full bg-[#22212170] flex justify-end items-center fixed right-0 top-0 z-[1000] '>
            <div className="h-[100vh] w-[100%] bg-white sm:w-[80%] md:w-[50%] lg:w-[40%]">
                <div className="w-[100%] flex items-center justify-between p-5   ">
                    <h1 className='uppercase text-[20px]  tracking-wider '>cart</h1>
                    <i class="fa-solid fa-x" onClick={hide}></i>
                </div>
                <div className='pl-5 py-2 text-[grey] border-y-[1px] border-[#5f545450]' >
                    <h1>You are eligible for free shipping.</h1>
                </div>

                <CheckOutSecond />
                <CheckOUtThird />
             
            </div>

        </div>
    )
}

export default Forthpage