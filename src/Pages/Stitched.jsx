import React from 'react'
import StitchedShow from '../Components/StitchedShow'
import { useEffect } from 'react'
const Stitched = () => {
  useEffect(() => {
            window.scrollTo(0, 0);
          }, [])
  return (
    <div className='min-h-[100vh] w-[100%] '>
        <StitchedShow />
    </div>
  )
}
 
export default Stitched