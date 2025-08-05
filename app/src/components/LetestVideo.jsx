import React from "react";
import NewsCard from './NewsCard';
const LatestVideo = () => {
  return (
  <>
    <div className="video-container">
      <h1 className="video-heading">Latest Video</h1>
      <video className="fullscreen-video" controls autoPlay muted>
        <source src="/videos/news.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
    <NewsCard/>
    </>
  );
};

export default LatestVideo;
