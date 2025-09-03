import React from "react";
import classes from "./loginPage.module.css";
import logo from "../assets/food-logo.jpg";

export default function Login() {
  return (
    <div className={classes.login}>
      <img src={logo} alt="Food Logo" className={classes.logo} />
      <p className={classes.welcome}>خوش آمدید</p>
      <form className={classes.form}>
        <label htmlFor="username">نام کاربری</label>
        <input type="text" id="username" placeholder="username" />

        <label htmlFor="password">رمزعبور</label>
        <input type="password" id="password" placeholder="password" />

        <button type="submit">ورود</button>
      </form>
    </div>
  );
}
