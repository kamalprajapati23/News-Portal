import React, { useState } from "react";
import news1 from '../assets/news1.jpg';
import news2 from '../assets/news2.jpg';
import news3 from '../assets/news3.jpg';
import Footer from './Footer';

const categories = [
  { name: "Politics", color: "#e74c3c", image: news1, title: "Government & Policy Updates", shadow: "0 4px 10px rgba(231, 76, 60, 0.4)" },
  { name: "Technology", color: "#3498db", image: news2, title: "Latest Tech Innovations", shadow: "0 4px 10px rgba(52, 152, 219, 0.4)" },
  { name: "Sports", color: "#2ecc71", image: news3, title: "Live Sports & Highlights", shadow: "0 4px 10px rgba(46, 204, 113, 0.4)" },
  { name: "Business", color: "#f39c12", image: news1, title: "Markets & Economy News", shadow: "0 4px 10px rgba(243, 156, 18, 0.4)" },
  { name: "Entertainment", color: "#9b59b6", image: news2, title: "Movies & Celebrities", shadow: "0 4px 10px rgba(155, 89, 182, 0.4)" },
  { name: "Health", color: "#1abc9c", image: news3, title: "Wellness & Fitness Tips", shadow: "0 4px 10px rgba(26, 188, 156, 0.4)" },
  { name: "Education", color: "#8e44ad", image: news1, title: "Exams, Results & Study Tips", shadow: "0 4px 10px rgba(142, 68, 173, 0.4)" },
  { name: "Jobs", color: "#16a085", image: news2, title: "Recruitment & Career News", shadow: "0 4px 10px rgba(22, 160, 133, 0.4)" },
  { name: "Monsoon", color: "#2980b9", image: news3, title: "Rainfall & Seasonal Updates", shadow: "0 4px 10px rgba(41, 128, 185, 0.4)", isRain: true },
  { name: "Science", color: "#d35400", image: news1, title: "Discoveries & Research", shadow: "0 4px 10px rgba(211, 84, 0, 0.4)" },
  { name: "Travel", color: "#c0392b", image: news2, title: "Destinations & Tourism", shadow: "0 4px 10px rgba(192, 57, 43, 0.4)" },
  { name: "Crime Reports", color: "#34495e", image: news3, title: "Crime Scenes & Cases", shadow: "0 4px 10px rgba(52, 73, 94, 0.4)" },
];

function NewsCard() {
  const [selectedCategory, setSelectedCategory] = useState("");

  const handleClick = (catName) => {
    setSelectedCategory(catName);
    alert(`Showing news for "${catName}" category`);
  };

  return (<>
    <div className="container my-4">
      <h4 className="mb-4 fw-bold text-center" style={{ color: "#007BFF", fontSize: "28px" }}>
        News Categories
      </h4>

      <div className="row g-4 justify-content-center">
        {categories.map((cat, i) => (
          <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={i}>
            <div
              className="rounded overflow-hidden text-center border d-flex flex-column justify-content-between position-relative"
              style={{
                height: "320px",
                backgroundColor: "#fff",
                boxShadow: cat.shadow,
                backgroundImage: cat.isRain
                  ? "repeating-linear-gradient(transparent, transparent 2px, rgba(255,255,255,0.4) 2px, rgba(255,255,255,0.4) 4px)"
                  : "none",
                animation: cat.isRain ? "rain 0.3s linear infinite" : "none"
              }}
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="img-fluid"
                style={{ height: "140px", objectFit: "cover", width: "100%" }}
              />
              <div className="px-3 mt-2">
                <p className="fw-semibold text-dark" style={{ fontSize: "14px" }}>
                  {cat.title}
                </p>
              </div>
              <div className="p-3 mt-auto">
                <button
                  className="btn fw-semibold text-white w-100"
                  style={{
                    backgroundColor: cat.color,
                    border: "none",
                    fontSize: "16px",
                    padding: "10px 0",
                  }}
                  onClick={() => handleClick(cat.name)}
                >
                  {cat.name}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedCategory && (
        <div className="alert alert-info mt-4 text-center">
          Selected Category: <strong>{selectedCategory}</strong>
        </div>
      )}

      <style>{`
        @keyframes rain {
          0% { background-position: 0 0; }
          100% { background-position: 0 10px; }cd
        }
      `}</style>
    </div>
    <Footer/>
    </>
  );
}

export default NewsCard;
