import React, { useContext, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { IoMdClose } from "react-icons/io";

import "./Sidebar.css";

export default function Sidebar({ onDataSend }) {
  const location = useLocation();
  const sidebarRef = useRef();
  onDataSend(sidebarRef);

  function clickClosMenu() {
    sidebarRef.current.style.right = "-250px";
    // document.documentElement.scrollTop = 0;
  }


  return (
    <div id="sidebar" ref={sidebarRef}>
      <IoMdClose className="sidebar__iconClose" onClick={clickClosMenu} />
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <div className="sidebar__logo___brand">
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

            <span> داشبورد </span>
          </div>
        </div>

        <div className="sidebar-menu-btn">
          <i className="fas fa-bars"></i>
        </div>
      </div>
      <div className="sidebar-menu">
        <ul>
          <li
            className={`${
              location.pathname == "/p-admin" ? "active-menu" : ""
            }   `}
          >
            <Link className="link" to="/p-admin">
              <span>صفحه اصلی</span>
            </Link>
          </li>
          <li
            className={`${
              location.pathname == "/p-admin/capmaing" ? "active-menu" : ""
            }   `}
          >
            <Link className="link" to="capmaing">
              <span> کمپین ها </span>
            </Link>
          </li>
          <li
            className={`${
              location.pathname == "/p-admin/articles" ? "active-menu" : ""
            }   `}
          >
            <Link className="link" to="articles">
              <span>مقاله ها</span>
            </Link>
          </li>
          <li
            className={`${
              location.pathname == "/p-admin/users" ? "active-menu" : ""
            }   `}
          >
            <Link className="link" to="users">
              <span>کاربران</span>
            </Link>
          </li>
          <li
            className={`${
              location.pathname == "/p-admin/tickets" ? "active-menu" : ""
            }   `}
          >
            <Link className="link" to="tickets">
              <span> درخواست های مشاوره </span>
            </Link>
          </li>
          <li>
            <Link className="link">
              <span>کدهای تخفیف</span>
            </Link>
          </li>
          <li>
            <Link className="link">
              <span>تخفیف همگانی</span>
            </Link>
          </li>
          <li>
            <Link className="link">
              <span>پیغام‌ها</span>
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
