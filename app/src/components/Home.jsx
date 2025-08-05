import React from "react";
import Slider from './Slider';
function Home() {
  return (
    <>
    <div
      className="w-100 text-center"
      style={{
        backgroundColor: "black",
        padding: "40px 10px",
      }}
    >
      <h1 className="fw-bold m-0">
        <span style={{ color: "#FF9933" }}>Welcome To </span>
         <span style={{ color: "green" }}>Indian </span>
        <span style={{ color: "#138808" }}>News Portal</span>
      </h1>
      <p className="lead m-0" style={{ color: "white" }}>
       <marquee > Indian News is the voice of a strong and active democracy. It shares true, clear, and fair news about politics, economy,technology, sports, entertainment, and culture. Our main
         goal is truth and public interest. From breaking news to detailed reports, this platform keeps you connected to the important events happening in India and around the world.</marquee>
      </p>
    </div>
        <Slider/>
   </>
  );
 
}


export default Home;
