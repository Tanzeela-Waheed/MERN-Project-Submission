
// src/layout/forms/AdsForm.jsx
import React, { useState } from "react";
import axios from "axios";
import UploadImage from "./UploadImage"; // steps ke hisaab se

const AdsForm = () => {
  const [ads, setAds] = useState({
    title: "",
    description: "",
    price: "",
    photos: [],
    uploading: false
  });

  const handleChange = (e) => {
    setAds({ ...ads, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post("/api/v1/create-ad", ads);
      console.log("Ad created successfully:", data);
      // Optionally reset form after submission
      setAds({
        title: "",
        description: "",
        price: "",
        photos: [],
        uploading: false
      });
    } catch (err) {
      console.log("Error creating ad:", err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label>Title</label>
        <input
          type="text"
          name="title"
          value={ads.title}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label>Description</label>
        <textarea
          name="description"
          value={ads.description}
          onChange={handleChange}
          required
        ></textarea>
      </div>

      <div className="mb-3">
        <label>Price</label>
        <input
          type="number"
          name="price"
          value={ads.price}
          onChange={handleChange}
          required
        />
      </div>

      {/* UploadImage component as per steps */}
      <UploadImage ads={ads} setAds={setAds} />

      <button type="submit">Create Ad</button>
    </form>
  );
};

export default AdsForm;
