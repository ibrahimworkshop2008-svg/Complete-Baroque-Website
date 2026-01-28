import React from 'react'

function Secondleftitem() {
    const list = [
        {value:"Avalibality" , arrow:"ri-arrow-down-s-line"},
        {value:"Type" , arrow:"ri-arrow-down-s-line"},
        {value:"Fabric" , arrow:"ri-arrow-down-s-line"},
        {value:"Size" , arrow:"ri-arrow-down-s-line"},
        {value:"Pieces" , arrow:"ri-arrow-down-s-line"},
        {value:"Product Style" , arrow:"ri-arrow-down-s-line"},
    ]
  return (
    <div className='h-[100vh] w-[26%] hidden lg:block'>
        <ul className='px-4 pl-6 mt-[20px]'>       
          {list.map((listItem, index) => {
           return <li key={index} className='py-[17px] border-b-[1.6px] text-[14px]  border-b-[#00000069] w-[100%] flex justify-between uppercase'>{listItem.value}<i className={`${listItem.arrow} text-[20px]`}></i></li>
          })}
        </ul>
    </div>
  )
}

export default Secondleftitem