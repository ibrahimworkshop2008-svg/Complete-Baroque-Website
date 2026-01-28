import React from "react";
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect } from "react";

const UpdateProduct = () => {
  const navigate = useNavigate()
  const { section, link, id } = useParams();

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
      Image8: "",
    },
    section: "",
    link: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name.startsWith("Image")) {
      // update images object
      setForm({
        ...form,
        images: {
          ...form.images,
          [name]: value,
        },
      });
    } else {
      setForm({
        ...form,
        [name]: value,
      });
    }
  };


  useEffect(() => {
    const token = localStorage.getItem("token");

    axios
      .get(`http://localhost:5000/api/products/${section}/${link}/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        setForm({
          title: res.data.title || "",
          price: res.data.price || "",
          img1: res.data.img1 || "",
          img2: res.data.img2 || "",
          images: res.data.images || {
            Image1: "",
            Image2: "",
            Image3: "",
            Image4: "",
            Image5: "",
            Image6: "",
            Image7: "",
            Image8: "",
          },
          section: res.data.section,
          link: res.data.link,
        });
      })
      .catch((err) => {
        console.log("Fetch error:", err.response || err);
      });
  }, [section, link, id]);

  const token = localStorage.getItem("token");
  console.log(token);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const imagesArray = Object.values(form.images).filter(Boolean);
    if (imagesArray.length < 3) {
      return alert("Please provide at least 3 images.");
    }

    try {
      await axios.put(
        `http://localhost:5000/api/products/${section}/${link}/${id}`,
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Product updated successfully!");
      navigate(-1)
    } catch (err) {
      console.error("Update error:", err.response || err);
      alert("Failed to update product");
    }
  };

  return (
    <>
      <h1 className="text-2xl font-semibold text-gray-800 md:text-3xl">
        Update Product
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
          <option value="" disabled>
            Select Section
          </option>
          <option value="OUR_OWN_LOOK" className="uppercase">
            Our Own Look
          </option>
          <option value="READY_TO_WEAR" className="uppercase">
            Ready To Wear
          </option>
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
          <option value="" disabled>
            Select Type
          </option>
          <option value="stitched" className="uppercase">
            Stitched
          </option>
          <option value="unstitched" className="uppercase">
            Unstitched
          </option>
          <option value="stitchedClothe" className="uppercase">
            stitchedClothe
          </option>
          <option value="unstitchedClothe" className="uppercase">
            unstitchedClothe
          </option>
          <option value="velvet" className="uppercase">
            velvet
          </option>
          <option value="formals" className="uppercase">
            formals
          </option>
          <option value="winter" className="uppercase">
            winter
          </option>

          <option value="ensembles" className="uppercase">
            Ensembles
          </option>
          <option value="shawls" className="uppercase">
            Shawls
          </option>
          <option value="dupattas" className="uppercase">
            Dupattas
          </option>
        </select>

        <button className="w-full rounded-xl bg-black py-3 text-sm font-semibold text-white transition hover:bg-black-600 active:scale-[0.98]">
          Update Product
        </button>
      </form>
    </>
  );
};

export default UpdateProduct;
