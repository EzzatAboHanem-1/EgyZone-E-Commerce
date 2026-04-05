import React from 'react';
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import Slider from "react-slick";
import './HeroSlider.css';
import img1 from '../assets/JH01J_LS05_2021.png';
import img2 from '../assets/Kids-Orange-Hoodie.png';
import img3 from '../assets/71NRfleFGeL.jpg';
import img4 from '../assets/Sony_WH1000XM4_feature.jpg';
import img5 from '../assets/mano-mens-t-shirt-white27624_12378c0a-13fe-4ae7-898c-97937bbc2aae.jpg';

export default function HeroSlider() {


const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: false,
  autoplay: true,
  autoplaySpeed: 3000,
};


  return (
    <div className="SliderContainer">

      <div className='overlay'></div>
      <div className="info">
        <h2>Winter Sale</h2>
        <p>Up to 50% off on selected items</p>
      </div>

      {/* <div className="btns">
        <button
        className=""
        onClick={() => sliderRef.current.slickPrev()}
      >
        <FaArrowLeft />
      </button>

      <button
        className=""
        onClick={() => sliderRef.current.slickNext()}
      >
        <FaArrowRight />
      </button>
      </div> */}


      <Slider {...settings} className='slick round-5'>
        <div>
          <img className="SliderImg" src={img1} alt="slide" />
        </div>
        <div>
          <img className="SliderImg" src={img2} alt="slide" />
        </div>
        <div>
          <img className="SliderImg" src={img3} alt="slide" />
        </div>
        <div>
          <img className="SliderImg" src={img4} alt="slide" />
        </div>
        <div>
          <img className="SliderImg" src={img5} alt="slide" />
        </div>
      </Slider>

    </div>
  );
}
