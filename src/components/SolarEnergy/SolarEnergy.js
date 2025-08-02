import React from "react";
import "./SolarEnergy.css";
import { motion } from "framer-motion";
import { fadeIn } from "../../variants";

export default function SolarEnergy() {
  return (
    <motion.div
      className="header-title"
      style={{ opacity: 0 }}
      variants={fadeIn("up", 0.3)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.7 }}
    >
      <div className="SolarEnergy container">
        <div className="SolarEnergy__rightBar">
          <button> مسیر راه اندازی انرژی خورشیدی </button>
          <span className="SolarEnergy__rightBar___title">
            قدم به قدم راه اندازی انرژی خورشیدی
          </span>
        </div>
        <div className="SolarEnergy__leftBar">
          <div className="SolarEnergy__leftBar___items">
            <ul>
              <li>
                <div className="SolarEnergy__leftBar___item">
                  <div className="SolarEnergy__leftBar___item___title">
                    <span>⚙️</span> گام اول : تحلیل هوشمند سیستم پیشنهادی
                  </div>
                  <div className="SolarEnergy__leftBar___item___text">
                    مصرف برق، محل نصب و نوع سقف خود را وارد کنید تا محاسبه آغاز
                    شود.
                  </div>
                </div>{" "}
              </li>
              <li>
                {" "}
                <div className="SolarEnergy__leftBar___item">
                  <div className="SolarEnergy__leftBar___item___title">
                    <span>🎗</span> گام دوم : مشاهده کمپین‌های فعال{" "}
                  </div>
                  <div className="SolarEnergy__leftBar___item___text">
                    کمپین‌هایی که با شرایط شما سازگار هستند را ببینید و به آنها
                    بپیوندید.{" "}
                  </div>
                </div>{" "}
              </li>
              <li>
                {" "}
                <div className="SolarEnergy__leftBar___item">
                  <div className="SolarEnergy__leftBar___item___title">
                    <span>🤝</span> گام سوم : مشارکت در خرید گروهی{" "}
                  </div>
                  <div className="SolarEnergy__leftBar___item___text">
                    با مشارکت در کمپین، از تخفیف خرید عمده و قیمت پایین‌تر
                    بهره‌مند شوید.{" "}
                  </div>
                </div>{" "}
              </li>
              <li>
                <div className="SolarEnergy__leftBar___item">
                  <div className="SolarEnergy__leftBar___item___title">
                    <span>🧑</span> گام چهارم: نصب و راه‌اندازی توسط تیم مجرب{" "}
                  </div>
                  <div className="SolarEnergy__leftBar___item___text">
                    با مشارکت در کمپین، از تخفیف خرید عمده و قیمت پایین‌تر
                    بهره‌مند شوید.{" "}
                  </div>
                </div>{" "}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
