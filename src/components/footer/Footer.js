import React from "react";
import "./Footer.css";
import { SlSocialLinkedin } from "react-icons/sl";
import { FaInstagram } from "react-icons/fa";
import { FiFacebook } from "react-icons/fi";
import { FaXTwitter } from "react-icons/fa6";
import Input from "../../components/Form/Input";

import { motion } from "framer-motion";
import { fadeIn } from "../../variants";

import swal from "sweetalert";

import {
  requiredValidator,
  minValidator,
  maxValidator,
  emailValidator,
} from "../../validators/rules";
import { useForm } from "../../hooks/useForm";

export default function Footer() {
  const [formState, onInputHandler] = useForm(
    {
      username: {
        value: "",
        isValid: false,
      },
      password: {
        value: "",
        isValid: false,
      },
    },
    false
  );

  const MembershipHandler = (e) => {
    e.preventDefault();
    swal({
      title: " از این به بعد از خبر ها جا نمیمونی ✌ ",
      icon: "success",
      buttons: " اوکی ",
    });
  };

  return (
      <motion.div
        className="header-title"
        style={{ opacity: 0 }}
        variants={fadeIn("up", 0.3)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.7 }}
      >
    <div className="Footer container">
      <div className="Footer__items">
        <div className="Footer__item___seloganMe">
          <div className="Footer__item___seloganMe___brand">
            <svg
              width="26"
              height="35"
              viewBox="0 0 26 35"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M22.8495 15.3667H17.6995V3.36667C17.6995 0.566665 16.1829 -1.90735e-06 14.3329 2.1L12.9995 3.61667L1.7162 16.45C0.166197 18.2 0.816198 19.6333 3.14953 19.6333H8.29953V31.6333C8.29953 34.4333 9.8162 35 11.6662 32.9L12.9995 31.3833L24.2829 18.55C25.8329 16.8 25.1829 15.3667 22.8495 15.3667Z"
                fill="#F56F4D"
              />
            </svg>
            <span>سلوگان</span>
          </div>
          <div className="Footer__item___seloganMe___text">
            با شماییم تا به انرژی خورشید دسترسی داشته باشید
          </div>
          <div className="Footer__item___seloganMe___icons">
            <div className="Footer__item___seloganMe___iconparent">
              {" "}
              <SlSocialLinkedin className="Footer__item___seloganMe___icon" />
            </div>
            <div className="Footer__item___seloganMe___iconparent">
              <FaInstagram className="Footer__item___seloganMe___icon" />
            </div>
            <div className="Footer__item___seloganMe___iconparent">
              <FiFacebook className="Footer__item___seloganMe___icon" />
            </div>
            <div className="Footer__item___seloganMe___iconparent">
              <FaXTwitter className="Footer__item___seloganMe___icon" />
            </div>
          </div>
        </div>
        <div className="Footer__item___menu">
          <span className="Footer__item___menu___title">منو</span>
          <div className="Footer__item___menu__items">
            <span>کمپین</span>
            <span>پنل کاربری</span>
            <span>تماس با ما </span>
          </div>
        </div>
        <div className="Footer__item___Membership">
          <span className="Footer__item___Membership___title">
            در حلقه بمانید !
          </span>
          <p>
            برای دریافت به‌روزرسانی‌های کمپین ها، نکات تخصصی و پیشنهادات ویژه،
            در خبرنامه ما عضو شوید.
          </p>
          <form action="" className="Footer__item___Membership___form">
            <Input
              className="login-form__username-input"
              id="username"
              type="text"
              placeholder=" عضویت در خبر نامه "
              element="input"
              validations={[requiredValidator(), emailValidator()]}
              onInputHandler={onInputHandler}
            />
            <input
              type="submit"
              name=""
              id=""
              value={"عضویت در خبرنامه"}
              onClick={(e) => MembershipHandler(e)}
            />
          </form>
        </div>
        <div className="Footer__item___Symbols">
          <div className="Footer__item___Symbols___img">
            <img
              src="/image/footer/75be75d493e7b8c412c75c34ddaddd7b3661blogo.png"
              alt=""
            />
          </div>
          <div className="Footer__item___Symbols___img">
            <img
              src="/image/footer/d12d716e07e7fd29016c3ac0f1622eb309a225bc.png"
              alt=""
            />
          </div>
        </div>
      </div>
      <hr class="footer__hr"></hr>
      <div className="Footer__copyRight">
        <div className="Footer__copyRight___links">
          <span>حریم خصوصی</span>
          <span>قوانین و شرایط</span>
        </div>
        <div className="Footer__copyRight___links___text">
          <p>.2025 Sologan. All rights reserved</p>
        </div>
      </div>
    </div></motion.div>
  );
}
