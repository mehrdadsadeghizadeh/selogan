import React from "react";
import "./Articles.css";

export default function Articles() {
  return (
    <div className="Articles">
      {" "}
      <div className="Articles__title">
        <span> ایجاد مقاله </span>
      </div>
      <div className="Articles__create">
        <form action="">
          <div className="Articles__create___input">
            <input type="text" placeholder="نام مقاله" />
            <input type="text" placeholder=" دسته بندی " />
          </div>
          <textarea name="" id="" placeholder=" توضیحات مقاله "></textarea>
          <br />
          <button> ایجاد مقاله </button>
        </form>
      </div>
      <div className="showOrders__boxs">
        <div className="Articles__title">
          <span> لیست مقاله های شما </span>
        </div>
        <div className="showOrders__box">
          <div className="showOrders__box__img">
            {" "}
            <img
              src="/image/Blog/f3d799ee2241683e57950933c69f5cb30549982d.png"
              className="imgOrderBox"
            />
          </div>
          <div className="showOrders__box__informationProduct">
            <div className="showOrders__box__informationProduct__namepro">
              <p> اسم مقاله : </p> <p>کد مقاله: </p>
            </div>
            <div className="showOrders__box__informationProduct__vlauepro">
              <p className="showOrders__box__name__product">
               مقایسه پنل خورشیدی
              </p>
              <p> 100C213DW </p>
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
            <button> حذف مقاله</button>
            <button> ویرایش مقاله </button>
          </div>
        </div>
        <div className="showOrders__box">
          <div className="showOrders__box__img">
            {" "}
            <img
              src="/image/Blog/f3d799ee2241683e57950933c69f5cb30549982d.png"
              className="imgOrderBox"
            />
          </div>
          <div className="showOrders__box__informationProduct">
            <div className="showOrders__box__informationProduct__namepro">
              <p>اسم مقاله : </p> <p>کد مقاله: </p>
            </div>
            <div className="showOrders__box__informationProduct__vlauepro">
              <p className="showOrders__box__name__product">
               مقایسه پنل خورشیدی
              </p>
              <p> 100C213DW </p>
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
            <button> حذف مقاله</button>
            <button> ویرایش مقاله </button>
          </div>
        </div>
      </div>
    </div>
  );
}
