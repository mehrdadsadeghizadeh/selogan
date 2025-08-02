import React from "react";
import "./Tickets.css";

export default function Tickets() {
  return (
    <div className="Tickets">
      <div className="showOrders__boxs">
        <div className="Ticketss__title">
          <span> لیست درخواست های مشاوره </span>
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
              <p> نام کمپین :</p>
              <p> از کاربر : </p>
              <p> شماره تلفن </p>
              <p> آیدی </p>
            </div>
            <div className="showOrders__box__informationProduct__vlauepro">
              <p className="showOrders__box__name__product">
                مقایسه پنل خورشیدی
              </p>
              <p> محسن ایمانی </p>
              <p> 09314783459 </p>
              <p> 149339iiqk1 </p>
            </div>
          </div>
          <div className="showOrders__box__Description">
            <p className="showOrders__box__informationProduct__namepro">
              توضیحات تیکت:
            </p>
            <p className="showOrders__box__Description__text">
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با
              استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله
              در ستون و سطرآنچنان که لازم است
            </p>
          </div>
          <div className="showOrders__box__btnconselOrder">
            <button> حذف مشاوره</button>
            <button> پاسخ به درخواست مشاوره</button>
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
              <p> نام کمپین :</p>
              <p> از کاربر : </p>
              <p> شماره تلفن </p>
              <p> آیدی </p>
            </div>
            <div className="showOrders__box__informationProduct__vlauepro">
              <p className="showOrders__box__name__product">
                مقایسه پنل خورشیدی
              </p>
              <p> محسن ایمانی </p>
              <p> 09314783459 </p>
              <p> 149339iiqk1 </p>
            </div>
          </div>
          <div className="showOrders__box__Description">
            <p className="showOrders__box__informationProduct__namepro">
              توضیحات تیکت:
            </p>
            <p className="showOrders__box__Description__text">
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با
              استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله
              در ستون و سطرآنچنان که لازم است
            </p>
          </div>
          <div className="showOrders__box__btnconselOrder">
            <button> حذف مشاوره</button>
            <button> پاسخ به درخواست مشاوره</button>
          </div>
        </div>
      </div>
    </div>
  );
}
