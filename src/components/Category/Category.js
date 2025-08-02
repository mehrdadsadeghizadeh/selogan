import React from "react";
import "./Category.css";

import { BsHouseFill } from "react-icons/bs";
import { BsBuildingsFill } from "react-icons/bs";
import { HiOutlineBuildingOffice2 } from "react-icons/hi2";
import { FiMaximize } from "react-icons/fi";
import { BsArrowLeft } from "react-icons/bs";
import { motion } from "framer-motion";
import { fadeIn } from "../../variants";

export default function Category() {
  return (
    <div className="Category container">
      <div className="Category__top">
        <button> دسته بندی ها </button>
        <span className="Category__top___title">
          {" "}
          انواع پنل ها برای انوع مصارف{" "}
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
        <div className="Category__items">
          <div className="Category__item">
            <div className="Category__item___parentIcon">
              <BsHouseFill className="Category__item___icon" />
            </div>
            <div className="Categore__item___Description">
              <div className="">
                <span className="categore__item___Description___title">
                  سقف خانگی
                </span>
                <div className="categore__item___Description___iconParent">
                  <BsArrowLeft className="categore__item___Description___icon" />
                </div>
              </div>
              <div className="categore__item__Description__text">
                <p>پنل خورشیدی برای سقف خانگی</p>{" "}
              </div>
            </div>
          </div>
          <div className="Category__item">
            <div className="Category__item___parentIcon">
              <BsBuildingsFill className="Category__item___icon" />
            </div>
            <div className="Categore__item___Description">
              <div className="">
                <span className="categore__item___Description___title">
                  سقف لوله
                </span>
                <div className="categore__item___Description___iconParent">
                  <BsArrowLeft className="categore__item___Description___icon" />
                </div>
              </div>
              <div className="categore__item__Description__text">
                <p> پنل خورشیدی برای سوله کارخانه </p>{" "}
              </div>
            </div>
          </div>
          <div className="Category__item">
            <div className="Category__item___parentIcon">
              <HiOutlineBuildingOffice2 className="Category__item___icon" />
            </div>
            <div className="Categore__item___Description">
              <div className="">
                <span className="categore__item___Description___title">
                  زمین باز
                </span>
                <div className="categore__item___Description___iconParent">
                  <BsArrowLeft className="categore__item___Description___icon" />
                </div>
              </div>
              <div className="categore__item__Description__text">
                <p> پنل خورشیدی برای زمین باز </p>{" "}
              </div>
            </div>
          </div>
          <div className="Category__item">
            <div className="Category__item___parentIcon">
              <FiMaximize className="Category__item___icon" />
            </div>
            <div className="Categore__item___Description">
              <div className="">
                <span className="categore__item___Description___title">
                  بالکن
                </span>
                <div className="categore__item___Description___iconParent">
                  <BsArrowLeft className="categore__item___Description___icon" />
                </div>
              </div>
              <div className="categore__item__Description__text">
                <p> پنل خورشیدی برای بالکن </p>{" "}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
