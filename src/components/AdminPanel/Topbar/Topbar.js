import React, { useContext, useEffect, useState } from "react";
import "./Topbar.css";
import { Link } from "react-router-dom";
import { IoIosMenu } from "react-icons/io";

export default function Topbar(props) {
  function clickMenuHandler() {
    if (props.getRef.current) {
      props.getRef.current.style.right = "0";
    }
  }

  return (
    <div className="Topbar">
      <div className="Topbar__items">
        <div className="Topbar__items___adminName">
          <IoIosMenu
            className="Topbar__items___icon"
            onClick={clickMenuHandler}
          />
          <div>
            ادمین سایت : <span> سینا احمدی </span>
          </div>
        </div>
        <div className="Topbar__item__btn">
          <div className="Topbar__items___btn">
            <Link className="link" to={"/"}>
              <button> بازگشت به خانه </button>
            </Link>
          </div>
          <div className="Topbar__items___btn">
            <button> خروج از داشبود </button>
          </div>
        </div>
      </div>
    </div>
  );
}
