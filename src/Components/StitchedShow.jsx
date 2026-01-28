import React from 'react'
import StitchedItemList from '../Components/StitchedItemsList'
import StitchedProduct from '../Components/StitchedProduct'
import { useParams } from "react-router-dom";
import Stitchhead from '../Components/StitchedHead'
import StitchedSecondpart from './StitchedSecondpart';
import { useEffect } from 'react';

const StitchedShow = () => {
      const {section, type, title } = useParams();
      console.log(type)
      console.log(section)
       useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

       // 🔥 KEY LINE
  return (
   <>
   <StitchedSecondpart title={title} />
    <Stitchhead />
    <div className='min-h-[100vh] w-[100%] flex mt-[20px]'>
       <StitchedItemList />
       <StitchedProduct type={type} section={section}  />
    </div>
    </>

  )
}

export default StitchedShow 

