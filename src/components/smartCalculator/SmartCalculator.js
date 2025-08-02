import React, { useRef } from "react";
import "./SmartCalculator.css";
import { MdOutlineSignpost } from "react-icons/md";
import { motion } from "framer-motion";
import { fadeIn } from "../../variants";

export default function SmartCalculator() {
  const answerFormRef = useRef();
  const FormRef = useRef();

  const answerFormHandel = (e) => {
    e.preventDefault();
    e.target.defaultValue = "محاسبه دوباره صرفه جویی من";
    answerFormRef.current.style.visibility = "visible";
    answerFormRef.current.style.opacity = "1";
    answerFormRef.current.style.transform = "translateY(15px)";
    FormRef.current.style.height = "800px";
  };

  return (
    <div className="SmartCalculator container">
      <motion.div
        className="header-title"
        style={{ opacity: 0 }}
        variants={fadeIn("left", 0.3)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.7 }}
      >
        <div className="SmartCalculator__rightBar">
          <div className="SmartCalculator__rightBar___btn">
            <span> محاسبه گر هوشمند </span>
          </div>
          <div className="SmartCalculator__rightBar___title">
            <span>چقدر صرفه‌جویی خواهید کرد؟</span>
          </div>
          <div className="SmartCalculator__rightBar___text">
            <p>
              هوش مصنوعی ما با توجه به مصرف برق شما، مناسب‌ترین اندازه سیستم،
              هزینه تخمینی و زمان بازگشت سرمایه را پیشنهاد می‌دهد
            </p>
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
        <div className="SmartCalculator__leftBar">
          <form action="" ref={FormRef}>
            <div className="SmartCalculator__leftBar___title">
              محاسبه صرفه جویی با هوش صنوعی
            </div>
            <div className="SmartCalculator__leftBar___text">
              با وارد کردن اطلاعات مصرفی، سیستم ما اندازه پنل، هزینه تخمینی و
              مدت بازگشت سرمایه را هوشمندانه محاسبه می‌کند.
            </div>
            <div className="SmartCalculator__leftBar___input">
              <label for="textcreator" className="textcreator">
                {" "}
                مصرف برق ماهانه (کیلووات){" "}
              </label>
              <input
                id="textcreator"
                className=""
                type="number"
                placeholder="25"
              />
            </div>
            <div className="SmartCalculator__leftBar___input">
              <select name="" id="">
                <option value="1">
                  <MdOutlineSignpost /> انتخاب استان
                </option>
                <option value="2"> خوزستان</option>
              </select>
            </div>
            <div className="SmartCalculator__leftBar___input">
              <select name=" " id="">
                <option value="">نوع فضا </option>
              </select>{" "}
            </div>
            <div className="SmartCalculator__leftBar___input">
              <select name=" " id="">
                <option value="1">نوع سقف </option>
              </select>{" "}
            </div>
            <div
              className="SmartCalculator__leftBar___answerForm"
              ref={answerFormRef}
            >
              <div className="SmartCalculator__leftBar___answerForm___item">
                <p>به شما سیستیم ۵ کیلووات پیشنهاد میشود.</p>
              </div>
              <div className="SmartCalculator__leftBar___answerForm___item">
                <p>
                  هزینه تخمینی اجرای پنل خورشیدی برای شما ۸۵ میلیون تومان است.
                </p>
              </div>
              <div className="SmartCalculator__leftBar___answerForm___item">
                <p>
                  تقریبا در طی ۴ سال و دو ماه سرمایه شما به طور کامل بر میگردد.
                </p>
              </div>
            </div>
            <div className="SmartCalculator__leftBar___btn">
              <input
                type="submit"
                onClick={(e) => answerFormHandel(e)}
                value="مشاهده صرفه‌جویی من"
              />
            </div>
          </form>
          <svg
            width="26"
            height="35"
            viewBox="0 0 26 35"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="SmartCalculator__leftBar___svg"
          >
            <path
              d="M22.8495 15.3667H17.6995V3.36667C17.6995 0.566665 16.1829 -1.90735e-06 14.3329 2.1L12.9995 3.61667L1.7162 16.45C0.166197 18.2 0.816198 19.6333 3.14953 19.6333H8.29953V31.6333C8.29953 34.4333 9.8162 35 11.6662 32.9L12.9995 31.3833L24.2829 18.55C25.8329 16.8 25.1829 15.3667 22.8495 15.3667Z"
              fill="#4263EB"
            />
          </svg>
        </div>
      </motion.div>
    </div>
  );
}
