import React, { useState } from "react";
import "./UserQuestions.css";
import { GoDash } from "react-icons/go";
import { FiPlus } from "react-icons/fi";

import { motion } from "framer-motion";
import { fadeIn } from "../../variants";

export default function UserQuestions() {
  const [ShowAnswer1, setShowAnswer1] = useState(false);
  const [ShowAnswer2, setShowAnswer2] = useState(false);
  const [ShowAnswer3, setShowAnswer3] = useState(false);
  const [ShowAnswer4, setShowAnswer4] = useState(false);
  const [ShowAnswer5, setShowAnswer5] = useState(false);

  return (
    <div className="UserQuestions container">
        <motion.div
        className="header-title"
        style={{ opacity: 0 }}
        variants={fadeIn("left", 0.3)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.7 }}
      >
      <div className="UserQuestions__rightBar">
        <button>سوالات متداول</button> <span>سوالاتی که از ما میپرسید</span>
      </div></motion.div>
        <motion.div
        className="header-title"
        style={{ opacity: 0 }}
        variants={fadeIn("right", 0.3)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.7 }}
      >
      <div className="UserQuestions__leftbar">
        <div className="UserQuestions__leftbar___items">
          <div>
            <div className="UserQuestions__leftbar___ask">
                آیا برای تمام استان‌ها نصب انجام می‌شود؟
            </div>
            <div
              className={`UserQuestions__leftbar___answer ${
                ShowAnswer1 ? "ShowAnswer" : ""
              }`}
            >
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با
              استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله
              در ستون و سطرآنچنان که لازم است
            </div>
          </div>
          <div className="UserQuestions__leftbar___btn">
            {!ShowAnswer1 ? (
              <span
                onClick={() => {
                  setShowAnswer1(true);
                }}
              >
                <FiPlus className="UserQuestions__leftbar___icon"/>
              </span>
            ) : (
              <span onClick={() => setShowAnswer1(false)}>
                {" "}
                <GoDash className="UserQuestions__leftbar___icon"/>{" "}
              </span>
            )}
          </div>
        </div>
        <div className="UserQuestions__leftbar___items">
          <div>
            <div className="UserQuestions__leftbar___ask">
                 آیا پرداخت اقساطی وجود دارد؟
            </div>
            <div
              className={`UserQuestions__leftbar___answer ${
                ShowAnswer2 ? "ShowAnswer" : ""
              }`}
            >
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با
              استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله
              در ستون و سطرآنچنان که لازم است
            </div>
          </div>
          <div className="UserQuestions__leftbar___btn">
            {!ShowAnswer2 ? (
              <span
                onClick={() => {
                  setShowAnswer2(true);
                }}
              >
                <FiPlus className="UserQuestions__leftbar___icon"/>
              </span>
            ) : (
              <span onClick={() => setShowAnswer2(false)}>
                {" "}
                <GoDash className="UserQuestions__leftbar___icon"/>
              </span>
            )}
          </div>
        </div>
        <div className="UserQuestions__leftbar___items">
          <div>
            <div className="UserQuestions__leftbar___ask">
              چه برندی از پنل‌ها استفاده می‌کنید؟
            </div>
            <div
              className={`UserQuestions__leftbar___answer ${
                ShowAnswer3 ? "ShowAnswer" : ""
              }`}
            >
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با
              استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله
              در ستون و سطرآنچنان که لازم است
            </div>
          </div>
          <div className="UserQuestions__leftbar___btn">
            {!ShowAnswer3 ? (
              <span
                 onClick={() => {
                  setShowAnswer3(true);
                }}
              >
                <FiPlus className="UserQuestions__leftbar___icon"/>
              </span>
            ) : (
              <span onClick={() => setShowAnswer3(false)}>
                {" "}
                <GoDash className="UserQuestions__leftbar___icon"/>
              </span>
            )}
          </div>
        </div>
        <div className="UserQuestions__leftbar___items">
          <div>
            <div className="UserQuestions__leftbar___ask">
                گارانتی به چه صورت است؟{" "}
            </div>
            <div
              className={`UserQuestions__leftbar___answer ${
                ShowAnswer4 ? "ShowAnswer" : ""
              }`}
            >
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با
              استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله
              در ستون و سطرآنچنان که لازم است
            </div>
          </div>
          <div className="UserQuestions__leftbar___btn">
            {!ShowAnswer4 ? (
              <span
                onClick={() => {
                  setShowAnswer4(true);
                }}
              >
                <FiPlus className="UserQuestions__leftbar___icon" />
              </span>
            ) : (
              <span onClick={() => setShowAnswer4(false)}>
                {" "}
                <GoDash className="UserQuestions__leftbar___icon"/>
              </span>
            )}
          </div>
        </div>
        <div className="UserQuestions__leftbar___items">
          <div className="UserQuestions__leftbar___item">
            <div className="UserQuestions__leftbar___ask">
              آیا برای منازل هم مناسب است؟{" "}
            </div>
            <div
              className={`UserQuestions__leftbar___answer ${
                ShowAnswer5 ? "ShowAnswer" : ""
              }`}
            >
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با
              استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله
              در ستون و سطرآنچنان که لازم است
            </div>
          </div>
          <div className="UserQuestions__leftbar___btn">
            {!ShowAnswer5 ? (
              <span
                onClick={() => {
                  setShowAnswer5(true);
                }}
              >
                <FiPlus  className="UserQuestions__leftbar___icon"/>
              </span>
            ) : (
              <span onClick={() => setShowAnswer5(false)}>
                {" "}
                <GoDash className="UserQuestions__leftbar___icon"/>
              </span>
            )}
          </div>
        </div>
      </div></motion.div>
    </div>
  );
}
 