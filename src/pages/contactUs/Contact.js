import React from "react";
import "./Contact.css";

import { SlSocialLinkedin } from "react-icons/sl";
import { FaInstagram } from "react-icons/fa";
import { FiFacebook } from "react-icons/fi";
import { FaXTwitter } from "react-icons/fa6";

export default function Contact() {
  return (
    <div className="contact container">
      <div className="contact__rightBar">
        <div className="contact__rightBar__title">
          <span>سوالی دارید ؟</span>
          <span>ما اینجاییم تا جواب بدهیم .</span>
        </div>
        <div className="contact__rightBar__text">
          <p>
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با
            استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در
            ستون و سطرآنچنان که لازم است
          </p>
        </div>
        <div className="contact__rightBar__wayCommunication">
          <div className="contact__rightBar__wayCommunication___item">
            <span>شماره تلفن</span>
            <span>۰۹۱۲ ۳۴۵ ۶۷۸۹</span>
          </div>
          <div className="contact__rightBar__wayCommunication___item">
            <span>ایمیل</span>
            <span>Lorem @gmail.com</span>
          </div>
        </div>
        <div className="contact__rightBar__address">
          <div className="contact__rightBar__address___item">
            <span>ساعت کار </span>
            <span>شنبه تا چهارشنبه: ۸:۰۰ تا ۱۶:۰۰پنج‌شنبه: ۸:۰۰ تا ۱۳:۰۰</span>
          </div>
          <div className="contact__rightBar__address___item">
            <span>آدرس</span>
            <span>
              تهران، خیابان شریعتی، بالاتر از خیابان دولت، کوچه مژده، پلاک ۷،
              طبقه دوم، واحد ۴
            </span>
          </div>
        </div>
        
        <div className="contact__rightBar___joining">
          <span>مارا دنبال کنید</span>
          <div className="Footer__item___seloganMe___icons">
            <div className="Footer__item___seloganMe___iconparent">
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
      </div>
      <div className="contact__leftBAr">
        <form action="">
          <div className="contact__leftBAr__form___input">
            <div className="contact__leftBAr__form__titleInout">
              <span>اسم کامل</span>
              <span>(الزامی)</span>
            </div>
            <input type="text" placeholder="امین سلطانی" />
          </div>
          <div className="contact__leftBAr__form___input">
            <div className="contact__leftBAr__form__titleInout">
              <span>آدرس ایمیل</span>
              <span>(الزامی)</span>
            </div>
            <input type="email" placeholder="ایمیل خودتونو وارد کنید" />
          </div>
          <div className="contact__leftBAr__form___input">
            <div className="contact__leftBAr__form__titleInout">
              <span>موضوع </span>
              <span>(الزامی)</span>
            </div>
            <input type="text" placeholder="موضوع را وارد کنید ." />
          </div>
          <div className="contact__leftBAr__form___input">
            <div className="contact__leftBAr__form__titleInout">
              <span>پیام </span>
              <span>(الزامی)</span>
            </div>
            <input type="textarrey" placeholder="پیامتونو اینجا بنویسید" />
          </div>
          <div className="contact__leftBAr__form___btn">
            <input type="submit" value={"ارسال"} />
          </div>
        </form>
      </div>
    </div>
  );
}
