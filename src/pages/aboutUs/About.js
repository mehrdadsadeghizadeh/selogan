import React from "react";
import "./About.css";
import { FaRegThumbsUp } from "react-icons/fa";
import { PiBookBookmarkLight } from "react-icons/pi";
import { IoExtensionPuzzleOutline } from "react-icons/io5";
import { MdOutlineFavoriteBorder } from "react-icons/md";
import { MdOutlineGroups } from "react-icons/md";
import { GoRocket } from "react-icons/go";

import { FaLayerGroup } from "react-icons/fa";

export default function About() {
  return (
    <div className="About container">
      <div className="About__header">
        <div className="About__header__title">
          <button>چجوری کار میکنه ؟</button>
          <span>پلتفرم ما چجوری کار میکنه ؟</span>
        </div>
        <div className="About__header___boxs">
          <div className="About__header___box">
            <div className="About__header___box__iconParent">
              <FaRegThumbsUp className="About__header___box__icon" />
            </div>
            <div>
              <span className="About__header___box___title">لورم ایپسوم</span>
              <p className="About__header___box__text">
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ،{" "}
              </p>
            </div>
          </div>{" "}
          <div className="About__header___box">
            <div className="About__header___box__iconParent">
              <PiBookBookmarkLight className="About__header___box__icon" />
            </div>
            <div>
              <span className="About__header___box___title">لورم ایپسوم</span>
              <p className="About__header___box__text">
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ،{" "}
              </p>
            </div>
          </div>{" "}
          <div className="About__header___box">
            <div className="About__header___box__iconParent">
              <IoExtensionPuzzleOutline className="About__header___box__icon" />
            </div>
            <div>
              <span className="About__header___box___title">لورم ایپسوم</span>
              <p className="About__header___box__text">
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ،{" "}
              </p>
            </div>
          </div>{" "}
          <div className="About__header___box">
            <div className="About__header___box__iconParent">
              <MdOutlineFavoriteBorder className="About__header___box__icon" />
            </div>
            <div>
              <span className="About__header___box___title">لورم ایپسوم</span>
              <p className="About__header___box__text">
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ،{" "}
              </p>
            </div>
          </div>{" "}
          <div className="About__header___box">
            <div className="About__header___box__iconParent">
              <MdOutlineGroups className="About__header___box__icon" />
            </div>
            <div>
              <span className="About__header___box___title">لورم ایپسوم</span>
              <p className="About__header___box__text">
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ،{" "}
              </p>
            </div>
          </div>{" "}
          <div className="About__header___box">
            <div className="About__header___box__iconParent">
              <GoRocket className="About__header___box__icon" />
            </div>
            <div>
              <span className="About__header___box___title">لورم ایپسوم</span>
              <p className="About__header___box__text">
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ،{" "}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="About__perspective">
        <div className="About__perspective___title">
          <button>ماموریت ها و چشم انداز ها</button>
          <span>ماموریت ها و چشم انداز های ما</span>
        </div>
        <div className="About__perspective___titleUs">
          <span>چشم انداز های ما</span>
          <p>
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با
            استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در
            ستون و سطرآنچنان که لازم است
          </p>
        </div>
      </div>
      <div className="About__mission">
        <div>
          <FaLayerGroup className="About__mission___icon" />
        </div>
        <div className="About__mission___items">
          <span>ماموریت های ما</span>
          <div className="About__mission___item">
            <p>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، </p>
          </div>{" "}
          <div className="About__mission___item">
            <p>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، </p>
          </div>{" "}
          <div className="About__mission___item">
            <p>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، </p>
          </div>{" "}
          <div className="About__mission___item">
            <p>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، </p>
          </div>
        </div>
      </div>
      <div className="About__Acquaintance">
        <div className="About__Acquaintance___title">
          <button>اعضای تیم </button>
          <span>مارو بهتر بشناسید</span>
          <p>
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با
            استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در
            ستون و سطرآنچنان که لازم است
          </p>
        </div>
        <div className="About__Acquaintance___boxs">
          <div className="About__Acquaintance___box">
            <div></div>
            <span className="About__Acquaintance___box___name">
              حسن حسین زاده
            </span>
            <span className="About__Acquaintance___box___j">مدیر مارکتینگ</span>
          </div>
          <div className="About__Acquaintance___box">
            <div></div>
            <span className="About__Acquaintance___box___name">
              حسن حسین زاده
            </span>
            <span className="About__Acquaintance___box___j">مدیر مارکتینگ</span>
          </div>
          <div className="About__Acquaintance___box">
            <div></div>
            <span className="About__Acquaintance___box___name">
              حسن حسین زاده
            </span>
            <span className="About__Acquaintance___box___j">مدیر مارکتینگ</span>
          </div>
          <div className="About__Acquaintance___box">
            <div></div>
            <span className="About__Acquaintance___box___name">
              حسن حسین زاده
            </span>
            <span className="About__Acquaintance___box___j">مدیر مارکتینگ</span>
          </div>
        </div>
      </div>
    </div>
  );
}
