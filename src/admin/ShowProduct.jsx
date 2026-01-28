import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const ShowProduct = () => {
  const navigate = useNavigate()
    const [product, setProduct] = useState([])
    useEffect(() => {
       const fetchProducts = async () => {
        try {
         const res = await axios.get("http://localhost:5000/api/products/");
         setProduct(res.data) 
        } catch(err){
            console.error("Error fetching products:", err)
        }
       }

       fetchProducts()
    }, [])



    const DeleteProduct = (id, section , link) => {
       axios.delete(`http://localhost:5000/api/products/${section}/${link}/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
       }).then(() => {
        setProduct((prev) => 
           prev.filter((product) => product._id !== id) 
        )
     
       }).catch((err) => console.log("Delete error:", err));

       }
    


  const UpdateProduct = (id, section, link) => {
    navigate(`edit/${section}/${link}/${id}`)
  }
    


  return (
    <div>
         <div className="p-2 md:p-6">
      <h1 className="mb-4 text-2xl font-bold">All Products</h1>

      {product.length === 0 ? (
        <p>No products found</p>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 ">
          {product.map((product) => (
            <div
              key={product._id}
              className="border  min-h-[400px] rounded-xl p-4 shadow relative"
            >

               <div className="relative overflow-hidden group">
            <img
              src={product.img1}
              alt={product.title}
              className="w-full h-[500px] md:h-[600px] object-cover object-top transition-opacity duration-300 opacity-100 group-hover:opacity-0"
            />

            {product.img2 && (
              <img
                src={product.img2}
                alt={product.title}
                className="absolute inset-0 w-full h-[600px] object-cover object-top transition-opacity duration-300 opacity-0 group-hover:opacity-100"
              />
            )}
            
            </div>
              <h2 className="mt-3 font-semibold">{product.title}</h2>
              <p className='uppercase text-[15px]'>Price: {product.price} RS</p>
              <p className=" w-[90%] text-[15px] text-gray-500 uppercase leading-[1.2] mt-2 mb-[3.4rem]">
                {product.section} / {product.link}
              </p>
              <div className='flex flex-wrap items-center justify-start gap-[20px] absolute bottom-[10px]'>
                <button onClick={() => UpdateProduct(product._id,product.section, product.link)} className='px-6 py-2 tracking-widest text-white uppercase bg-black rounded'>update</button>
                <button onClick={() => DeleteProduct(product._id,product.section, product.link)} className='uppercase py-2 px-6 tracking-widest text-white bg-[#808080a8] rounded' >delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
    </div>
  )
}

export default ShowProduct