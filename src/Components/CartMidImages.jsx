import React from 'react';

function CartMidImages({ info }) {
  // info is an array of products
  return (
    <div className=' hidden lg:flex lg:visible min-h-[100vh] w-[50%]  flex-col justify-between items-center py-6 px-[30px] gap-8'>
      {info.map((man, index) => {
        const images = Object.values(man.images); // convert images object to array
        return images.map((img, idx) => {
          if(!img) return null;
          return(
          <div key={`${index}-${idx}`} className='h-[700px] w-[100%]'>
            <img
              src={img}
              alt={`product-${index}-img-${idx}`}
              className='object-cover object-top w-full h-full'
            />
          </div>
          );
      });
      })}
    </div>
  );
}

export default CartMidImages;
