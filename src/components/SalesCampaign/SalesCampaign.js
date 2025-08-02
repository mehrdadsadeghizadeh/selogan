import React from "react";
import "./SalesCampaign.css";
import SalesCampaignBox from "../SalesCampaignBox/SalesCampaignBox";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import { motion } from "framer-motion";
import { fadeIn } from "../../variants";

export default function SalesCampaign() {
  return (
    <div className="SalesCampaign container">
      <div className="SalesCampaign__header">
        <button>کمپین فروش</button>
        <span className="SalesCampaign__header___title">
          فروش ویژه پنل های خورشیدی
        </span>
      </div>
      <motion.div
        className="header-title"
        style={{ opacity: 0 }}
        variants={fadeIn("left", 0.3)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.7 }}
      >
        <div className="SalesCampaign__SalesCampaignBoxs">
          <Swiper
            slidesPerView={3}
            spaceBetween={30}
            loop={true}
            breakpoints={{
              2280: {
                slidesPerView: 5,
              },
              1850: {
                slidesPerView: 4,
              },
              1498: {
                slidesPerView: 3,
              },
              600: {
                slidesPerView: 2,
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
              <SalesCampaignBox />
            </SwiperSlide>
            <SwiperSlide>
              <SalesCampaignBox />
            </SwiperSlide>
            <SwiperSlide>
              <SalesCampaignBox />
            </SwiperSlide>
            <SwiperSlide>
              <SalesCampaignBox />
            </SwiperSlide>
          </Swiper>
        </div>
      </motion.div>
    </div>
  );
}
