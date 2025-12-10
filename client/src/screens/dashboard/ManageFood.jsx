import axios from "axios";
import React, { useState, useEffect } from "react";
import apis from "../../config/apis";
import { useNavigate, useParams } from "react-router-dom";
import { errorToast, successToast } from "../../helpers/toastify";
import UploadImage from "./UploadImage";

// ADD FOOD FORM 
export const AddFoodForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    desc: "",
    images: ""
  });

  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(`${apis.foods}/addfood`, formData);

      if (data.success) {
        successToast(data.message || "Food added successfully!");
      } else if (data.error) {
        errorToast(data.error);
      }

    } catch (err) {
      console.log("Add Error:", err.message);
      errorToast("Failed to add food");
    }
  };

  return (
    <div className="h-[627px] bg-gray-100 flex flex-col justify-center items-center p-6">

      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-3xl flex flex-col md:flex-row gap-8">

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="flex-1"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Add Food Details
          </h2>

          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              className="border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-red-400"
            />
            <input
              type="text"
              name="price"
              placeholder="Price"
              value={formData.price}
              onChange={handleChange}
              className="border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          <input
            type="text"
            name="desc"
            placeholder="Description"
            value={formData.desc}
            onChange={handleChange}
            className="border rounded-lg p-3 mt-4 w-full focus:outline-none focus:ring-2 focus:ring-red-400"
          />

          <input
            type="text"
            name="images"
            placeholder="Image URL"
            value={formData.images}
            onChange={handleChange}
            className="border rounded-lg p-3 mt-4 w-full focus:outline-none focus:ring-2 focus:ring-red-400"
          />

          <button
            type="submit"
            className="w-full bg-red-500 text-white font-semibold mt-6 py-3 rounded-lg hover:bg-red-600 transition-all"
          >
            Save Food
          </button>
        </form>

        <div className="flex-1 flex flex-col items-center justify-center border border-[#6F4E37] rounded-2xl p-6 bg-white shadow-md hover:shadow-lg transition-shadow duration-300">
          <h3 className="text-xl font-semibold text-[#6F4E37] mb-4">
            Upload Food Image
          </h3>
          <UploadImage setFormData={setFormData} />
        </div>

      </div>

    </div>
  );
};


// UPDATE FOOD FORM
export const UpdateFoodForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    desc: "",
    images: ""
  });

  //  Fetch existing Food by ID
  useEffect(() => {
    const fetchFood = async () => {
      try {
        const { data } = await axios.get(`${apis.foods}/${id}`);
        if (data?._id) setFormData(data);
        else errorToast("Food not found");
      } catch (err) {
        console.log("Fetch Error:", err.message);
        errorToast("Failed to load Food details");
      }
    };
    fetchFood();
  }, [id]);

  //  Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  //  Update Food
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.put(`${apis.foods}/update/${id}`, formData);
      if (data?.message) {
        successToast(data.message);
        navigate("/Dashboard");
      } else if (data?.error) {
        errorToast(data.error);
      }
    } catch (err) {
      console.log("Update Error:", err.message);
      errorToast("Failed to update Food");
    }
  };

  return (
    <div className="h-[627px] bg-gray-100 flex flex-col justify-center items-center p-6">

      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-3xl flex flex-col md:flex-row gap-8">

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="flex-1"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Update Food
          </h2>

          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              className="border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-red-400"
            />
            <input
              type="text"
              name="price"
              placeholder="Price"
              value={formData.price}
              onChange={handleChange}
              className="border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          <input
            type="text"
            name="desc"
            placeholder="Description"
            value={formData.desc}
            onChange={handleChange}
            className="border rounded-lg p-3 mt-4 w-full focus:outline-none focus:ring-2 focus:ring-red-400"
          />

          <input
            type="text"
            name="images"
            placeholder="Image URL"
            value={formData.images}
            onChange={handleChange}
            className="border rounded-lg p-3 mt-4 w-full focus:outline-none focus:ring-2 focus:ring-red-400"
          />

          <button
            type="submit"
            className="w-full bg-[#6F4E37] text-white font-semibold mt-6 py-3 rounded-lg hover:bg-[#4B2E05] transition-all"
          >
            Update Food
          </button>
        </form>

        {/* Image Upload */}
        <div className="flex-1 flex flex-col items-center justify-center border border-[#6F4E37] rounded-2xl p-6 bg-white shadow-md hover:shadow-lg transition-shadow duration-300">
          <h3 className="text-xl font-semibold text-[#6F4E37] mb-4">
            Upload / Change Food Image
          </h3>
          <UploadImage />
        </div>

      </div>

    </div>
  );
};


//   Delete Food By ID
export const handleDelete = async (id, dispatch) => {
  const confirm = window.confirm("This action will permanently delete the Food. Proceed?")

  if (confirm) {
    try {
      const { data } = await axios.delete(`${apis.foods}/deleteFood/${id}`);
      if (data?.message) {
        successToast(data.message)
        setTimeout(() => {
          location.href = "/dashboard"
        }, 1000)
      }
    } catch (err) {
      console.error("Delete Error:", err.message);
      errorToast("Failed to delete Food");
    }
  }
};
