import React from "react";
import "./Capmaing.css";
export default function Capmaing() {
  return (
    <div className="CapmaingAdminPanel">
      {" "}
      <div className="CapmaingAdminPanel__title">
        <span> ایجاد کمپین </span>
      </div>
      <div className="CapmaingAdminPanel__create">
        <form action="">
          <div className="CapmaingAdminPanel__create___input">
            <input type="text" placeholder="نام کمپین" />
            <input type="text" placeholder=" قیمت کمپین " />
          </div>
          <textarea name="" id="" placeholder=" توضیحات کمپین "></textarea>
          <br />
          <button> ایجاد کمپین </button>
        </form>
      </div>
      <div className="showOrders__boxs">
        <div className="CapmaingAdminPanel__title">
          <span> لیست کمپین های شما </span>
        </div>
        <div className="showOrders__box">
          <div className="showOrders__box__img">
            {" "}
            <img
              src="/image/SalesCampaignBox/dd1ef8778afc6ef5e872abf651b72e3773e0b676.png"
              className="imgOrderBox"
            />
          </div>
          <div className="showOrders__box__informationProduct">
            <div className="showOrders__box__informationProduct__namepro">
              <p>نام پنل: </p> <p>کد محصول: </p> <p> قیمت: </p>{" "}
            </div>
            <div className="showOrders__box__informationProduct__vlauepro">
              <p className="showOrders__box__name__product">
                پنل ترینا ۶۰ کیلووات
              </p>
              <p> 100C213DW </p>
              <p> 48,000,000 </p>
            </div>
          </div>
          <div className="showOrders__box__Description">
            <p className="showOrders__box__informationProduct__namepro">
              {" "}
              توضیحات:
            </p>
            <p className="showOrders__box__Description__text">
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با
              استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله
              در ستون و سطرآنچنان که لازم است
            </p>
          </div>
          <div className="showOrders__box__btnconselOrder">
            <button> حذف کمپین</button>
            <button> ویرایش کمپین </button>
          </div>
        </div>
        <div className="showOrders__box">
          <div className="showOrders__box__img">
            {" "}
            <img
              src="/image/SalesCampaignBox/dd1ef8778afc6ef5e872abf651b72e3773e0b676.png"
              className="imgOrderBox"
            />
          </div>
          <div className="showOrders__box__informationProduct">
            <div className="showOrders__box__informationProduct__namepro">
              <p>نام پنل: </p> <p>کد محصول: </p> <p> قیمت: </p>{" "}
            </div>
            <div className="showOrders__box__informationProduct__vlauepro">
              <p className="showOrders__box__name__product">
                پنل ترینا ۶۰ کیلووات
              </p>
              <p> 100C213DW </p>
              <p> 48,000,000 </p>
            </div>
          </div>
          <div className="showOrders__box__Description">
            <p className="showOrders__box__informationProduct__namepro">
              {" "}
              توضیحات:
            </p>
            <p className="showOrders__box__Description__text">
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با
              استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله
              در ستون و سطرآنچنان که لازم است
            </p>
          </div>
          <div className="showOrders__box__btnconselOrder">
            <button> حذف کمپین</button>
            <button> ویرایش کمپین </button>
          </div>
        </div>
      </div>
    </div>
  );
}
