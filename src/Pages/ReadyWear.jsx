import React from 'react'
import { useNavigate } from 'react-router-dom'
function Secondcoll() {
  const navigate = useNavigate()
    const boxInfo = [
        {src: "https://baroque.pk/cdn/shop/files/109_062ec75a-755e-4c07-a108-1d842a3592dd.jpg?v=1767180336&width=500", btn: "FORMALS", type: "formals", section:"READY_TO_WEAR" },
        {src: "https://baroque.pk/cdn/shop/files/106_1bac3366-3464-47a1-b957-0fbf3a380881.jpg?v=1767179797&width=500", btn: "VELVET", type: "velvet", section:"READY_TO_WEAR"},
        {src: "https://baroque.pk/cdn/shop/files/92_b5820b64-1af6-4296-a4ce-a643fa6dde37.jpg?v=1767179817&width=500", btn: "WINTER", type: "winter", section:"READY_TO_WEAR"}
    ]
  return (
    <div className='min-h-screen px-4 w-full md:px-10'>
      <div className='flex flex-col lg:flex-row   gap-4 items-center justify-between '>
        

        {boxInfo.map((box, index) => {
          return   <div  key={index} onClick={() => navigate(`/Product/${box.section}/${box.type}/${box.btn}`)} className="w-full lg:w-1/3  relative group overflow-hidden cursor-pointer ">
          <img src={box.src} className='transition w-full h-full object-cover duration-[2s] transform group-hover:scale-[1.1]' />
          <button className='tracking-wider text-[16px] fancy-btn px-[40px] py-[11px] bg-[#DDDDDD] absolute bottom-[30px] transform -translate-x-1/2 left-1/2'>
            {box.btn}
          </button>
        </div>
        })}
       
  

    
      </div>
    </div>
  )
}

export default Secondcoll