import React, { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { IoIosMenu } from "react-icons/io";
import { IoMdClose } from "react-icons/io";

import "./Navbar.css";

export default function Navbar() {
  const nav__item__links = useRef();
  const navRef = useRef();

  const location = useLocation()

  useEffect(() => {
    document.addEventListener("scroll", scrollHandler);
    function scrollHandler() {
      if (document.documentElement.scrollTop > 60) {
        if (navRef.current) {
          navRef.current.style.position = "fixed";
          navRef.current.style.boxShadow = " 0 1px 3px 0 rgba(0, 0, 0, 0.1)";
          navRef.current.style.padding = "20px 64px";
        }
      } else {
        if (navRef.current) {
          navRef.current.style.position = "absolute";
          navRef.current.style.boxShadow = "";
          navRef.current.style.padding = "32px 64px";
        }
      }
    }
    return () => {
      window.removeEventListener("scroll", scrollHandler);
    };
  }, []);

  function clickMenuHandler() {
    nav__item__links.current.style.left = "0";
  }
  function clickClosMenu() {
    nav__item__links.current.style.left = "-256px";
    // document.documentElement.scrollTop = 0;
  }

  return (
    <nav>
      <div className="nav" ref={navRef}>
        <div className="nav__items">
          <div className="nav__item__brand">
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
            <Link className="link" to={"/"}>
              <span>سلوگان</span>
            </Link>
          </div>
          <div className="nav__item__links" ref={nav__item__links}>
            <IoMdClose
              className="nav__item__iconClose"
              onClick={clickClosMenu}
            />
            <Link to={"/capmaing"} className="link">
              <div className={`nav__item__lin ${location.pathname == "/capmaing" ? "nav__item__lin__activ" : ""}`}>
                <span> کمپین ها </span>
              </div>{" "}
            </Link>
            <Link className="link" to={"/blog"}>
              <div className={`nav__item__lin ${location.pathname == "/blog" ? "nav__item__lin__activ" : ""}`}>
                <span> وبلاگ </span>
              </div>{" "}
            </Link>
            <Link className="link" to={"/contact"}>
              <div className={`nav__item__lin ${location.pathname == "/contact" ? "nav__item__lin__activ" : ""}`}>
                <span> تماس با ما </span>
              </div>{" "}
            </Link>

            <Link className="link" to={"/about"}>
              <div className={`nav__item__lin ${location.pathname == "/about" ? "nav__item__lin__activ" : ""}`}>
                <span> درباره ما</span>
              </div>{" "}
            </Link>
            <Link className="link" to={"/login"}>
              <div className="nav__item__lin acont__sm">
                <span> ورود به حساب کاربری </span>
              </div>{" "}
            </Link>
          </div>
          <div className="nav__item__btn">
            <Link className="link" to={"/login"}>
              <button> ورود به پنل کاربری </button>
            </Link>
            <div className="nav__item__iconParent">
              <IoIosMenu
                className="nav__item__icon"
                onClick={clickMenuHandler}
              />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
