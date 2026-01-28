
import axios from "axios";
import { useState } from "react";
import {  useNavigate } from "react-router-dom";

const AddProduct = () => {
    const navigate = useNavigate()
  
  const [form, setForm] = useState({
    title: "",
    price: "",
    img1: "",
    img2: "",
    images: {
      Image1: "",
      Image2: "",
      Image3: "",
      Image4: "",
      Image5: "",
      Image6: "",
      Image7: "",
      Image8: ""
    },
    section: "",
    type: "",
  });

  // handle both normal fields and images object
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name.startsWith("Image")) {
      // update images object
      setForm({
        ...form,
        images: {
          ...form.images,
          [name]: value
        }
      });
    } else {
      setForm({
        ...form,
        [name]: value
      });
    }
  };

    const token = localStorage.getItem("token");
  if (!token) return alert("Admin not logged in");

  const handleSubmit = async (e) => {
    e.preventDefault();

    // check minimum 3 images
    const imagesArray = Object.values(form.images).filter(img => img);
    if (imagesArray.length < 3) {
      return alert("Please provide at least 3 images.");
    }

    if (!form.section || !form.type) {
      return alert("Please select Section and Type.");
    }

    try {
      // POST request to backend: /api/products/:section/:link
      const response = await axios.post(
        `http://localhost:5000/api/products/${form.section}/${form.type}`,
        form,
        {
    headers: {
      Authorization: `Bearer ${token}`   // 👈 token send here
    },
  }
      );

      console.log("Product Added:", response.data);
      alert("Product added successfully!");

      // reset form
      setForm({
        title: "",
        price: "",
        img1: "",
        img2: "",
        images: {
          Image1: "",
          Image2: "",
          Image3: "",
          Image4: "",
          Image5: "",
          Image6: "",
          Image7: "",
          Image8: ""
        },
        section: "",
        type: "",
      });
      navigate(-1)
    } catch (err) {
      console.error("Error adding product:", err.response || err);
      alert("Failed to add product. Check console for details.");
    }
  };

  return (
    <>
      <h1 className="text-2xl font-semibold text-gray-800 md:text-3xl">
        Add Product
        <span className="block h-1 mt-0 bg-black rounded-full w-14"></span>
      </h1>

      <form
        onSubmit={handleSubmit}
        className="w-full p-6 mt-2 space-y-5 bg-white border border-gray-100 shadow-lg rounded-2xl"
      >
        {/* Basic Fields */}
        <input
          required
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Product Title"
          className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm shadow-sm focus:border-[#000000a9] focus:ring-2 focus:ring-[#000000b4] focus:outline-none"
        />

        <input
          required
          name="price"
          value={form.price}
          onChange={handleChange}
          placeholder="Price"
          className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm shadow-sm focus:border-[#000000a9] focus:ring-2 focus:ring-[#000000b4] focus:outline-none"
        />

        <input
          required
          name="img1"
          value={form.img1}
          onChange={handleChange}
          placeholder="Image URL 1"
          className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm shadow-sm focus:border-[#000000a9] focus:ring-2 focus:ring-[#000000b4] focus:outline-none"
        />

        <input
          required
          name="img2"
          value={form.img2}
          onChange={handleChange}
          placeholder="Image URL 2"
          className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm shadow-sm focus:border-[#000000a9] focus:ring-2 focus:ring-[#000000b4] focus:outline-none"
        />

        {/* Images Object Fields */}
        <h2 className="mt-4 text-xl font-semibold">Add Images (Min 3)</h2>
        {Object.keys(form.images).map((key) => (
          <input
            key={key}
            name={key}
            value={form.images[key]}
            onChange={handleChange}
            placeholder={`${key} URL`}
            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm shadow-sm focus:border-[#000000a9] focus:ring-2 focus:ring-[#000000b4] focus:outline-none"
          />
        ))}

        {/* Section & Type */}
        <h2 className="mt-4 text-xl font-semibold">Select Section & Type</h2>
        <select
          required
          name="section"
          value={form.section}
          onChange={handleChange}
          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm shadow-sm focus:border-[#000000a9] focus:ring-2 focus:ring-[#000000b4] focus:outline-none"
        >
          <option value="" disabled>Select Section</option>
          <option value="OUR_OWN_LOOK" className="uppercase">Our Own Look</option>
          <option value="READY_TO_WEAR" className="uppercase">Ready To Wear</option>
          <option value="CHANTELLE_COLLECTION">CHANTELLE_COLLECTION</option>
          <option value="ESSENTIAL">ESSENTIAL</option>
        </select>

        <select
          required
          name="type"
          value={form.type}
          onChange={handleChange}
          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm shadow-sm focus:border-[#000000a9] focus:ring-2 focus:ring-[#000000b4] focus:outline-none"
        >
          <option value="" disabled>Select Type</option>
          <option value="stitched" className="uppercase">Stitched</option>
          <option value="unstitched" className="uppercase">Unstitched</option>
          <option value="stitchedClothe" className="uppercase">stitchedClothe</option>
          <option value="unstitchedClothe" className="uppercase">unstitchedClothe</option>
          <option value="velvet" className="uppercase">velvet</option>
          <option value="formals" className="uppercase">formals</option>
          <option value="winter" className="uppercase">winter</option>
          
          <option value="ensembles" className="uppercase">Ensembles</option>
          <option value="shawls" className="uppercase">Shawls</option>
          <option value="dupattas" className="uppercase">Dupattas</option>
        </select>

        <button className="w-full rounded-xl bg-black py-3 text-sm font-semibold text-white transition hover:bg-black-600 active:scale-[0.98]">
          Add Product
        </button>
      </form>
    </>
  );
};

export default AddProduct;

