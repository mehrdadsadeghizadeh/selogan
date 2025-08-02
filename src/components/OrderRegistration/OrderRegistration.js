import React from "react";
import "./OrderRegistration.css";
import { MdOutlineSignpost } from "react-icons/md";

export default function OrderRegistration() {
  return (
    <div className="OrderRegistration container">
      <div className="OrderRegistration__header">
        <button>ثبت سفارش سریع</button>
        <span>سفارش خودتونو در سریع ترین زمان ثبت کنید</span>
      </div>
      <div className="OrderRegistration__form">
        <form action="">
          <div className="SmartCalculator__leftBar___title">فرم ثبت سفارش</div>
          <div className="SmartCalculator__leftBar___text">
            اطلاعات ثبت سفارش خودتونو به ما وارد کنید
          </div>
          <div className="SmartCalculator__leftBar___input">
            <label for="textcreator" className="textcreator">
              نام شرکت یا شخص حقیقی
            </label>
            <input
              id="textcreator"
              className=""
              type="number"
              placeholder="شرکت ایکس"
            />
          </div>
          <div className="SmartCalculator__leftBar___input">
            <label for="textcreator" className="textcreator">
              شماره تماس
            </label>
            <input
              id="textcreator"
              className=""
              type="number"
              placeholder="۰۹۱۲ ۳۴۵ ۶۷۸۹"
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
              <option value="1">نوع سقف </option>
            </select>{" "}
          </div>
          <div className="SmartCalculator__leftBar___input">
            <label for="textcreator" className="textcreator">
              توضیحات اختیاری
            </label>
            <input id="textcreator" className="" type="textarea" />
            {/* <textarea name="message" rows="3" cols="20"   id="textcreator">
                 </textarea> */}
          </div>
          <div className="SmartCalculator__leftBar___btn">
            <input
              type="submit"
              onClick={(e) => e.preventDefault()}
              value=" ثبت سفارش "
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
    </div>
  );
}
