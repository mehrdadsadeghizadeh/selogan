import React from "react";
import "./Header.css";
import { MdKeyboardArrowLeft } from "react-icons/md";
import { motion } from "framer-motion";
import { fadeIn } from "../../variants";

export default function Header() {
  return (
    <div className="header container">
      <motion.div
        className="header-title"
        style={{ opacity: 0 }}
        variants={fadeIn("left", 0.3)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.7 }}
      >
        <div className="header__right">
          <div className="header__right__title">
            <span>تجربه یک سرمایه گذاری موفق</span>
          </div>
          <div className="header__right__titleOriginal">
            با{" "}
            <span className="header__right__titleOriginal__psan1">
              {" "}
              خرید گروهی
            </span>{" "}
            ، انرژی خورشیدی را با{" "}
            <span className="header__right__titleOriginal__psan2">
              قیمت کمتر
            </span>{" "}
            تجربه کنید
            <svg
              width="40"
              height="52"
              viewBox="0 0 26 35"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="header__right__titleOriginal___svg"
            >
              <path
                d="M22.8495 15.3667H17.6995V3.36667C17.6995 0.566665 16.1829 -1.90735e-06 14.3329 2.1L12.9995 3.61667L1.7162 16.45C0.166197 18.2 0.816198 19.6333 3.14953 19.6333H8.29953V31.6333C8.29953 34.4333 9.8162 35 11.6662 32.9L12.9995 31.3833L24.2829 18.55C25.8329 16.8 25.1829 15.3667 22.8495 15.3667Z"
                fill="#F56F4D"
              />
            </svg>{" "}
          </div>
          <div className="header__right__text">
            <p>
              پلتفرم هوشمند برای دریافت پیشنهادهای بهینه نصب پنل خورشیدی، متناسب
              با موقعیت جغرافیایی، بودجه و الگوی مصرف واقعی شما.
            </p>
          </div>
          <div className="header__right__links">
            <span> مشاهده کمپین های فعال </span>
            <MdKeyboardArrowLeft className="header__right__links__icon" />
            <button> دریافت مشاوره رایگان </button>
          </div>
        </div>
      </motion.div>
      <motion.div
        className="header-title"
        style={{ opacity: 0 }}
        variants={fadeIn("right", 0.3)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.7 }}
      >
        <div className="header__left">
          <div className="header__left__img">
            <img
              src="/image/header/69103ed50b97fa947c721e06ca4d8f23b2acdb5a.png"
              alt="img"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
