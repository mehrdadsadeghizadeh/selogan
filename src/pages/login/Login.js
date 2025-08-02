import React, { useRef } from "react";
import "./Login.css";
import { Link } from "react-router-dom";
import Input from "../../components/Form/Input";
import {
  requiredValidator,
  minValidator,
  maxValidator,
  emailValidator,
  phonenValidator,
} from "../../validators/rules";
import { useForm } from "../../hooks/useForm";
import swal from "sweetalert";

export default function Login() {
  const registration = useRef();
  const userType = useRef();
  const login = useRef();
  const company = useRef();
  const [formState, onInputHandler] = useForm(
    {
      username: {
        value: "",
        isValid: false,
      },
      password: {
        value: "",
        isValid: false,
      },
    },
    false
  );

  const isValidFormLogin = () => {
     const userData = {
      identifier: formState.inputs.username.value,
      password: formState.inputs.password.value,
    };
    swal({
      title: "همچین کاربری وجود ندارد",
      icon: "error",
      buttons: "تلاش دوباره",
    });
  };

  return (
    <div className="Login container">
      <div className="container-login">
        <div className="login-page">
          <div className="login form" ref={login}>
            <header> حساب کاربری </header>
            <form action="#">
              <Input
                className="login-form__username-input"
                id="username"
                type="text"
                placeholder=" شماره موبایل خود را وارد کنید  "
                element="input"
                validations={[
                  requiredValidator(),
                  maxValidator(11),
                  phonenValidator(),
                ]}
                onInputHandler={onInputHandler}
              />
              <Input
                className="login-form__password-input"
                id="username"
                type="text"
                placeholder=" پسورد خود را وارد کنید "
                element="input"
                validations={[
                  requiredValidator(),
                  minValidator(8),
                  maxValidator(20),
                ]}
                onInputHandler={onInputHandler}
              />
              <a href="#"> رمز ورود خود را فراموش کردید؟ </a>
              <button
                className="form-button"
                onClick={(e) => {
                  e.preventDefault();
                  isValidFormLogin();
                }}
              >
                {" "}
                ورود{" "}
              </button>
            </form>
            <div className="signup login__ask">
              <span className="signup">
                حساب کاربری ندارید ؟
                <label
                  htmlFor="check"
                  onClick={() => {
                    userType.current.style.display = "block";
                    login.current.style.display = "none";
                  }}
                >
                  {" "}
                  ثبت نام کنید{" "}
                </label>
              </span>
              <Link className="link" to={"/"}>
                <span className="login__backTOHome">بازگشت به خانه</span>
              </Link>
            </div>
          </div>
          <div className="userType form" ref={userType}>
            <header> چه نوع مصرف کننده ایی هستید ؟ </header>
            <form action="#">
              <button
                className="form-button realConsumer"
                onClick={(e) => {
                  e.preventDefault();
                  registration.current.style.display = "block";
                  userType.current.style.display = "none";
                }}
              >
                مصرف‌کننده خانگی (حقیقی)
              </button>
              <button
                className="form-button"
                onClick={(e) => {
                  e.preventDefault();
                  userType.current.style.display = "none";
                  company.current.style.display = "block";
                }}
              >
                کارخانه یا شرکت (حقوقی)
              </button>
            </form>
            <div className="signup login__ask">
              <span className="signup">
                حساب کاربری دارید؟
                <label
                  onClick={() => {
                    userType.current.style.display = "none";
                    login.current.style.display = "block";
                  }}
                >
                  {" "}
                  وارد شوید{" "}
                </label>
              </span>
              <Link className="link" to={"/"}>
                <span className="login__backTOHome">بازگشت به خانه</span>
              </Link>
            </div>
          </div>
          <div className="registration form" ref={registration}>
            <header> ثبت نام </header>
            <form action="#">
              <Input
                className="login-form__nsme&lastName-input"
                id="username"
                type="text"
                placeholder=" نام و نام خانوادگی "
                element="input"
                validations={[
                  requiredValidator(),
                  minValidator(5),
                  maxValidator(20),
                ]}
                onInputHandler={onInputHandler}
              />
              <Input
                className="login-form__phonen-input"
                id="username"
                type="text"
                placeholder=" شماره موبایل خود را وارد کنید  "
                element="input"
                validations={[
                  requiredValidator(),
                  maxValidator(11),
                  phonenValidator(),
                ]}
                onInputHandler={onInputHandler}
              />
              <Input
                className="login-form__password-input"
                id="username"
                type="text"
                placeholder=" پسورد خود را وارد کنید "
                element="input"
                validations={[
                  requiredValidator(),
                  minValidator(8),
                  maxValidator(20),
                ]}
                onInputHandler={onInputHandler}
              />

              <p className="messagePassword">
                {" "}
                پسورد حداقل باید 8 کارکتر باشد !
              </p>
              <Input
                className="login-form__password-input"
                id="username"
                type="text"
                placeholder=" پسورد خود را مجدد وارد کنید "
                element="input"
                validations={[
                  requiredValidator(),
                  minValidator(8),
                  maxValidator(20),
                ]}
                onInputHandler={onInputHandler}
              />
              <button
                className="form-button"
                onClick={(e) => {
                  e.preventDefault();
                }}
              >
                {" "}
                ایجاد حساب{" "}
              </button>
            </form>
            <div className="signup login__ask">
              <span
                className="signup"
                onClick={() => {
                  registration.current.style.display = "none";
                  login.current.style.display = "block";
                }}
              >
                حساب کاربری دارید؟
                <label htmlFor="check"> وارد شوید </label>
              </span>
              <Link className="link" to={"/"}>
                <span className="login__backTOHome">بازگشت به خانه</span>
              </Link>
            </div>
          </div>
          <div className="registration registration-company form" ref={company}>
            <header> ثبت نام </header>
            <form action="#">
            <Input
                className="login-form__username-input"
                id="username"
                type="text"
                placeholder=" نام سازمان و یا شرکت را وارد کنید "
                element="input"
                validations={[
                  requiredValidator(),
                  minValidator(3),
                  maxValidator(20),
                ]}
                onInputHandler={onInputHandler}
              />
              <Input
                className="login-form__phonen-input"
                id="username"
                type="text"
                placeholder=" شماره تلفن خود را وارد کنید "
                element="input"
                validations={[
                  requiredValidator(),
                  maxValidator(11),
                  phonenValidator()
                ]}
                onInputHandler={onInputHandler}
              />
               <Input
                className="login-form__password-input"
                id="username"
                type="text"
                placeholder=" پسورد خود را وارد کنید "
                element="input"
                validations={[
                  requiredValidator(),
                  minValidator(8),
                  maxValidator(20),
                ]}
                onInputHandler={onInputHandler}
              />
              <p className="messagePassword">
                {" "}
                پسورد حداقل باید 8 کارکتر باشد !
              </p>
              <Input
                className="login-form__password-input"
                id="username"
                type="text"
                placeholder=" پسورد خود  مجدد را وارد کنید "
                element="input"
                validations={[
                  requiredValidator(),
                  minValidator(8),
                  maxValidator(20),
                ]}
                onInputHandler={onInputHandler}
              />
              <button
                className="form-button"
                onClick={(e) => {
                  e.preventDefault();
                }}
              >
                {" "}
                ایجاد حساب{" "}
              </button>
            </form>
            <div className="signup login__ask">
              <span
                className="signup"
                onClick={() => {
                  company.current.style.display = "none";
                  login.current.style.display = "block";
                }}
              >
                حساب کاربری دارید؟
                <label htmlFor="check"> وارد شوید </label>
              </span>
              <Link className="link" to={"/"}>
                <span className="login__backTOHome">بازگشت به خانه</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
