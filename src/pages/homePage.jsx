import React, { useState } from 'react';
import DaysSelector from '../components/DaysSelector';
import Categories from '../components/Categories';
import classes from './HomePage.module.css';

export default function HomePage() {
  const [selectedDay, setSelectedDay] = useState(null);

  return (
    <div className={classes.home}>
      <DaysSelector selectedDay={selectedDay} setSelectedDay={setSelectedDay} />
      {selectedDay && <Categories selectedDay={selectedDay} />}
    </div>
  );
}
