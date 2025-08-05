import React from "react";
import img1 from "../assets/news1.jpg";
import img2 from "../assets/news2.jpg";
import img3 from "../assets/news3.jpg";
import LatestVideo from "./LetestVideo";


function SliderRow() {
  const newsItems = [1, 2, 3, 4, 5, 6];

  return (<>
    <div className="container-fluid px-2">
      <div className="d-flex flex-md-row flex-column gap-3">
        {/* Slider Section */}
        <div
          className="flex-shrink-0"
          style={{ width: "100%", maxWidth: "100%", flex: "1 1 66%" }}
        >
          <div
            id="newsCarousel"
            className="carousel slide"
            data-bs-ride="carousel"
            data-bs-interval="3000"
          >
            <div className="carousel-inner">
              <div className="carousel-item active">
                <img
                  src={img1}
                  className="d-block w-100"
                  alt="News 1"
                  style={{ height: "300px", objectFit: "cover" }}
                />
              </div>
              <div className="carousel-item">
                <img
                  src={img2}
                  className="d-block w-100"
                  alt="News 2"
                  style={{ height: "300px", objectFit: "cover" }}
                />
              </div>
              <div className="carousel-item">
                <img
                  src={img3}
                  className="d-block w-100"
                  alt="News 3"
                  style={{ height: "300px", objectFit: "cover" }}
                />
              </div>
            </div>

            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#newsCarousel"
              data-bs-slide="prev"
            >
              <span className="carousel-control-prev-icon"></span>
            </button>
            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#newsCarousel"
              data-bs-slide="next"
            >
              <span className="carousel-control-next-icon"></span>
            </button>
          </div>
        </div>

        {/* Cards Section with Infinite Scroll */}
        <div
          className="flex-shrink-0 overflow-hidden"
          style={{
            width: "100%",
            maxWidth: "100%",
            flex: "1 1 33%",
            height: "300px",
            background: "#fff",
            borderRadius: "8px",
          }}
        >
          <div className="scroll-wrapper">
            <div className="scroll-content">
              {[...newsItems, ...newsItems].map((num, index) => (
                <div key={index} className="card mb-3 mx-2">
                  <div className="row g-0">
                    <div className="col-4">
                      <img
                        src={img1}
                        className="img-fluid rounded-start"
                        alt={`News ${num}`}
                      />
                    </div>
                    <div className="col-8">
                      <div className="card-body py-2 px-2">
                        <h6 className="card-title mb-1">Breaking News {num}</h6>
                        <p className="card-text">
                          <small>Some quick update...</small>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
    <LatestVideo/>
    </>
  );
}

export default SliderRow;
