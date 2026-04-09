import React from "react";
import "./Hero.css";
import img1 from "../assets/Hero/hero-1.jpg";
import img2 from "../assets/Hero/hero-2.jpg";
import img3 from "../assets/Hero/hero-3.png";

const Hero = () => {
  return (
    <div
      id="carouselExampleRide"
      className="carousel slide position-absolute top-0 start-0 end-0 bottom-0"
      data-bs-ride="true"
    >
      <div className="carousel-indicators">
        <button
          type="button"
          data-bs-target="#carouselExampleRide"
          data-bs-slide-to={0}
          className="active round"
          aria-current="true"
          aria-label="Slide 1"
        />
        <button
          className="round "
          type="button"
          data-bs-target="#carouselExampleRide"
          data-bs-slide-to={1}
          aria-label="Slide 2"
        />
      </div>
      <div className="carousel-inner ">
        <div className="carousel-item active hero  ">
          <img
            src={img1}
            className="d-block w-100 position-relative"
            alt="..."
          />
          <div className="inner-img ">
            <img src={img3} className="position-absolute z-1 top-0" alt="" />
          </div>
        </div>
        <div className="carousel-item ">
          <img src={img2} className="d-block w-100 " alt="..." />
        </div>
      </div>

    </div>

    
  );
};

export default Hero;
