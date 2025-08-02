import React from "react";
import "./SuccessfulExperiences.css";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import { motion } from "framer-motion";
import { fadeIn } from "../../variants";

import CustomizedDotLineChart from "../CustomizedDotLineChart/CustomizedDotLineChart";
export default function SuccessfulExperiences() {
  return (
    <div className="SuccessfulExperiences container">
      <div className="SuccessfulExperiences__header">
        <button>تجربه های موفق</button>
        <span>بررسی و مقایسه پروژه های انجام شده</span>
      </div>
        <motion.div
        className="header-title"
        style={{ opacity: 0 }}
        variants={fadeIn("left", 0.3)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.7 }}
      >
      <div className="SuccessfulExperiences__Chart">
        <Swiper
          slidesPerView={2}
          spaceBetween={10}
          loop={true}
          breakpoints={{
            2280: {
              slidesPerView: 5,
            },
            1850: {
              slidesPerView: 4,
            },
            1300: {
              slidesPerView: 3,
            },
            990: {
              slidesPerView: 2,
            },
            980: {
              slidesPerView: 1,
            },
            0: {
              // centeredSlides: true,
              slidesPerView: 1,
            },
          }}
          className="mySwiper"
          //   id="ChefsSuggestion-swiper"
        >
          <SwiperSlide>
            <div className="SuccessfulExperiences__Chart___slider">
              <CustomizedDotLineChart />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="SuccessfulExperiences__Chart___slider">
              <CustomizedDotLineChart />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="SuccessfulExperiences__Chart___slider">
              <CustomizedDotLineChart />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="SuccessfulExperiences__Chart___slider">
              <CustomizedDotLineChart />
            </div>
          </SwiperSlide>
        </Swiper>
      </div></motion.div>
    </div>
  );
}
