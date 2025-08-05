import React from "react";

const cities = [
  { name: "Lucknow", img: "/images/lucknow.jpg" },
  { name: "Gorakhpur", img: "/images/gorakhpur.jpg" },
  { name: "Mumbai", img: "/images/mumbai.jpg" },
  { name: "Punjab", img: "/images/punjab.jpg" },
  { name: "Rohtak", img: "/images/rohtak.jpg" },
  { name: "Delhi", img: "/images/delhi.jpg" },
  { name: "Jaipur", img: "/images/jaipur.jpg" },
  { name: "Bangalore", img: "/images/bangalore.jpg" },
  { name: "Hyderabad", img: "/images/hyderabad.jpg" }, // ✅ New card added
];

const CityGallery = () => {
  return (
    <div className="city-section">
      <h2 className="city-heading">Cities 🏙️</h2>
      <div className="city-gallery">
        {cities.map((city, index) => (
          <div className="city-card" key={index}>
            <img src={city.img} alt={city.name} className="city-image" />
            <p className="city-name">{city.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CityGallery;
