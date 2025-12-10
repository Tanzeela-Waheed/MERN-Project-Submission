import React, { useState } from "react";
import axios from "axios";
// import { Avatar } from "antd";


const UploadImage = ({setFormData}) => {
  const [ads, setAds] = useState({
    photos: [],
    uploading: false
  });

  // Upload image function
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setAds({ ...ads, uploading: true });   //(processing start ho gayi)

    const reader = new FileReader();   ////  File Reader,file ko base 64 format me convert krta he.
    reader.readAsDataURL(file);
    reader.onload = async () => {
      try {
        const image = reader.result;
        const { data } = await axios.post("http://localhost:6060/api/v1/upload-image", { image });

        const imageUrl = data.Location;
            setFormData((prev) => ({      //image ko aws pe bhej rha he
          ...prev,                          
          images: imageUrl,
        }));

        setAds((prev) => ({
          ...prev,
          photos: [data, ...prev.photos],   //{new image add hogyi or processing-stop}
          uploading: false
        }));
      } catch (err) {
        console.log(err);
        setAds({ ...ads, uploading: false });
        alert("Upload failed…try again");
      }
    };
  };



  // Delete image function
  const deleteImageUpload = async (file) => {
    const ask = window.confirm("Delete Image?");
    if (!ask) return;

    setAds({ ...ads, uploading: true });

    try {
      const { data } = await axios.post("http://localhost:7070/api/v1/delete-image", file);
      if (data?.ok) {
        setAds((prev) => ({
          ...prev,
          photos: prev.photos.filter((p) => p.Key !== file.Key), //Ye photos array me se delete hui image hata deta hai.
          uploading: false
        }));
      }
    } catch (err) {
      console.log(err);
      setAds({ ...ads, uploading: false });
      alert("Delete failed…try again");
    }
  };

  return (
     <div className="relative w-full h-64 border-2 border-dashed border-gray-400 rounded-2xl flex items-center justify-center bg-gray-50 overflow-hidden">
      {/* Agar koi image upload hui hai */}
      {ads.photos && ads.photos.length > 0 ? (
        <div>
        <img
          src={ads.photos[0]?.Location}
          alt="Uploaded"
          className="absolute inset-0 w-full h-full object-cover transition-all duration-300"
        />

          <button
            onClick={() => deleteImageUpload(ads.photos[0])}
            className="absolute top-3 right-3 bg-white/80 text-red-600 border border-red-400 
                      hover:bg-red-600 hover:text-white transition-all duration-300 
                      px-3 py-1.5 rounded-full shadow-md backdrop-blur-sm 
                      text-sm font-medium"
          >
            ✕ Delete
          </button>
          

      </div>
    ) : (
      /* Agar koi image nahi hai to ye up load text dikhaye */
      <label className="cursor-pointer flex flex-col items-center justify-center">
        <span className="text-gray-500 text-lg mb-2">
          {ads.uploading ? "Processing..." : "Upload Photos"}
        </span>
        <input type="file" onChange={handleImageUpload} style={{ display: "none" }}/>
     </label>
    )}


    {ads.uploading && (
      <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 text-white font-semibold">
        Processing....
      </div>
    )}

  </div>
  );
};

export default UploadImage ;








   



