import React, { useContext } from 'react'
import ProductContext from '../Context/ProductContext';

const DigitalIcons = ({color, marginLeft, hidden}) => {
     const {country, setCountry} = useContext(ProductContext)
      const selectObj = [
    { value: "pakistan", city: "Pakistan" },
    { value: "india", city: "India" },
    { value: "afghanistan", city: "Afghanistan" },
    { value: "bangladesh", city: "Bangladesh" },
  ];




  return (
    <div>
       
           <select  value={country}  onChange={(e) => setCountry(e.target.value)} className={`p-2 ${color} ${marginLeft} ${hidden} border  rounded text-[17px] mr-[10px] text-[black] bg-[transparent] border-none outline-none`}>
        {selectObj.map((opt, index) => (
          <option className='text-[17px] ' key={index} value={opt.value}>
            {opt.city}
          </option>
        ))}
      </select>
    
    </div>
  )
}

export default DigitalIcons