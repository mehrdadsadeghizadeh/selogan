import React from "react";
import "./MyAccount.css";
import { Link } from "react-router-dom";
import { TbLogout2 } from "react-icons/tb";

export default function MyAccount() {
  return (
    <div className="MyAccount container">
      <div className="container-MayAccont">
        <div className="MayAccont">
          <div className="MayAccont__title">
            <span> مشخصات شما </span>
          </div>
          <div className="userInfo">
            <div className="userInfo__item">
              <p> نام و نام خانوداگی :</p>
              <input
                type="text"
                // value={name}
                // onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="userInfo__item">
              <p> ایمیل: </p>
              <input
                type="email"
                // value={email}
                // onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="userInfo__item">
              <p> رمز عبور: </p>
              <input
                type="text"
                // value={password}
                // onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="userInfo__item">
              <p> شماره موبایل: </p>
              <input
                type="text"
                // value={phone}
                // onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <div className="userInfo__item">
              <p> کد ملی: </p>
              <input
                type="text"
                // value={nationalCode}
                // onChange={(e) => setNationalCode(e.target.value)}
              />
            </div>
            <div className="userInfo__item">
              <p> آدرس محل سکونت: </p>
              <input
                type="text"
                // value={address}
                // onChange={(e) => setAddress(e.target.value)}
              />
            </div>
            <div className="userInfo__item">
              <p> میانگین مصرف ماهانه برق: </p>
              <input
                type="text"
                // value={address}
                // onChange={(e) => setAddress(e.target.value)}
              />
            </div>
          </div>
          <div className="MayAccont__footer">
            <div
              className="logOut"
              // onClick={logoutHandler}
            >
              <TbLogout2 className="logOut__icon" />
              <p> خروج از حساب کاربری </p>
            </div>
            <div className="saveInfoBtn">
              <button
              // onClick={saveNewInfoUser}
              >
                {" "}
                ذخیره اطلاعات{" "}
              </button>
            </div>
          </div>

          <div className="MyCapmaing">
            <div className="MyCapmaing__title">
              <span> کمپین های شما </span>
            </div>
            <div className="showOrders__boxs">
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
                    <p>نام قطعه: </p> <p>کد محصول: </p> <p> قیمت: </p>{" "}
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
                    لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و
                    با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه
                    و مجله در ستون و سطرآنچنان که لازم است
                  </p>
                </div>
                <div className="showOrders__box__btnconselOrder">
                  <button> لغو سفارش </button>
                  <button> درخواست مشاوره </button>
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
                    <p>نام قطعه: </p> <p>کد محصول: </p> <p> قیمت: </p>{" "}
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
                    لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و
                    با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه
                    و مجله در ستون و سطرآنچنان که لازم است
                  </p>
                </div>
                <div className="showOrders__box__btnconselOrder">
                  <button> لغو سفارش </button>
                  <button> درخواست مشاوره </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
