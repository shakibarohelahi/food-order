import React, { useState } from "react";
import classes from "../pages/homePage.module.css";

const daysOfWeek = [
  { name: "شنبه", day: 2 },
  { name: "یکشنبه", day: 3 },
  { name: "دوشنبه", day: 4 },
  { name: "سه‌شنبه", day: 5 },
  { name: "چهارشنبه", day: 6 },
  { name: "پنج‌شنبه", day: 7 },
  { name: "جمعه", day: 8 },
];

export default function DaysSelector({ selectedDay, setSelectedDay }) {
  const today = new Date();
  const threeDaysAgo = new Date();
  threeDaysAgo.setDate(today.getDate() - 3);

  const isSelectable = (dayNum) => {
    const dayDate = new Date();
    dayDate.setDate(today.getDate() + (dayNum - today.getDay()));
    return dayDate <= threeDaysAgo || dayNum <= 4; // شنبه تا چهارشنبه قابل انتخاب
  };

  return (
    <div className={classes.days}>
      {daysOfWeek.map((d) => (
        <div
          key={d.day}
          className={`${classes.day} ${
            selectedDay === d.day ? classes.selected : ""
          } ${!isSelectable(d.day) ? classes.disabled : ""}`}
          onClick={() => isSelectable(d.day) && setSelectedDay(d.day)}
        >
          <span>{d.name}</span>
          <span>{d.day}</span>
        </div>
      ))}
    </div>
  );
}
