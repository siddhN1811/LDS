import React from "react";
import "./timeline.css";
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const Timeline = () => {
  return (
    <section id="design-section" className="design-section">
      <h2>Our TimeLine</h2>
      <div className="timeline">
        {/* 7th June */}
        <div className="timeline-component timeline-content t2">
          <div className="timeline-expand-component">
            <h3>7th June</h3>
            <p>Where it all started, with a hinge match.</p>
            <div className="carousel-wrapper">
              <div className="image-carousel">
                <Swiper
                  modules={[Navigation, Pagination, Autoplay]}
                  spaceBetween={50}
                  slidesPerView={1}
                  navigation
                  pagination={{ clickable: true }}
                  autoplay={{ delay: 3000 }}
                >
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                </Swiper>
              </div>
            </div>
          </div>
        </div>
        {/* -------------------------------------------------------------------------------------------------- */}
        <div className="timeline-middle"><div className="timeline-circle"></div></div>
        <div className="timeline-empty"></div>
        <div className="timeline-empty"></div>

        <div className="timeline-middle"><div className="timeline-circle"></div></div>

        {/* 28th July */}
        <div className="timeline-component timeline-content t1">
          <div className="timeline-expand-component">

            <h3>28th July</h3>
            <p>
              First date, Mumbai
              <a href="https://yugioh-essentials.vercel.app/" target="_blank" rel="noreferrer"></a>
            </p>
            <div className="carousel-wrapper">
              <div className="image-carousel">
                <Swiper
                  modules={[Navigation, Pagination, Autoplay]}
                  spaceBetween={50}
                  slidesPerView={1}
                  navigation
                  pagination={{ clickable: true }}
                  autoplay={{ delay: 3000 }}
                >
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                </Swiper>
              </div>
            </div>
          </div>
        </div>

        {/* 20th August */}
        <div className="timeline-component timeline-content t2">
          <div className="timeline-expand-component">
            <h3>20th August</h3>
            <p>
              The Proposal{" "}
              <a href="https://github.com/siddhN1811/Portfolio" target="_blank" rel="noreferrer"></a>
            </p>
            <div className="carousel-wrapper">
              <div className="image-carousel">
                <Swiper
                  modules={[Navigation, Pagination, Autoplay]}
                  spaceBetween={50}
                  slidesPerView={1}
                  navigation
                  pagination={{ clickable: true }}
                  autoplay={{ delay: 3000 }}
                >
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                </Swiper>
              </div>
            </div>
          </div>
        </div>

        <div className="timeline-middle"><div className="timeline-circle"></div></div>
        <div className="timeline-empty"></div>
        <div className="timeline-empty"></div>

        <div className="timeline-middle"><div className="timeline-circle"></div></div>

        {/* 18th Dec */}
        <div className="timeline-component timeline-content t3">
          <div className="timeline-expand-component">

            <h3>18th Dec</h3>
            <p>
              Delhi Trip
              <a href="https://github.com/siddhN1811/FLMS" target="_blank" rel="noreferrer">&nbsp;</a>
            </p>

            <div className="carousel-wrapper">
              <div className="image-carousel">
                <Swiper
                  modules={[Navigation, Pagination, Autoplay]}
                  spaceBetween={50}
                  slidesPerView={1}
                  navigation
                  pagination={{ clickable: true }}
                  autoplay={{ delay: 3000 }}
                >
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                  <SwiperSlide><img className="timeline-expand-image" src="src\assets\public\our_story_image_2.jpeg" alt="Logo" /></SwiperSlide>
                </Swiper>
              </div>
            </div>
          </div>
        </div>

        <div className="timeline-empty"></div>
      </div>
    </section>
  );
};

export default Timeline;   