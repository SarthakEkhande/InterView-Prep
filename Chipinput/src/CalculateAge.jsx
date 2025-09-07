import React, { useState } from 'react';

const CalculateAge = () => {
  const [date, setDate] = React.useState("");
    const [Error, setError] = React.useState("");
const [TotalDays,setTotalDays]=useState(null)

    const dateDiffInDays=(PastDate)=>{
  const currentDate = new Date();
  const oldDate = new Date(PastDate);

  // Normalize (ignore hours/min/sec for accurate days)
  currentDate.setHours(0, 0, 0, 0);
  oldDate.setHours(0, 0, 0, 0);

  // Check if oldDate is in past or future
  const isFuture = oldDate > currentDate;

  // Ensure start is smaller date, end is bigger
  let start = isFuture ? currentDate : oldDate;
  let end = isFuture ? oldDate : currentDate;

  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();
  let days = end.getDate() - start.getDate();

  // Adjust days/months if negative
  if (days < 0) {
    months -= 1;
    // get number of days in previous month
    const prevMonth = new Date(end.getFullYear(), end.getMonth(), 0).getDate();
    days += prevMonth;
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  // Total day difference
  const totalDays = Math.floor((oldDate - currentDate) / (1000 * 60 * 60 * 24));

  return {
    years: isFuture ? -years : years,
    months: isFuture ? -months : months,
    days: isFuture ? -days : days,
    // totalDays
  };
    }
  console.log("date",date);
  const CalculateAgeonly=()=>{
        setError("")
        setTotalDays(null)

    if(date === ""){
      setError("Please Select a Date")
    }
    console.log("CalculateAgeonly",date);
    const remaningdays=dateDiffInDays(date)
    console.log("remaningdays",remaningdays);
    
   if(remaningdays.days <0){
    setError("Birthdate cannot be in the future")
    return
   }
    setTotalDays(remaningdays)
   
    
    
  }
  
  return (
    <div>
     <div className="conatiner">
      <h2 className="title"></h2>
      <label className="label"></label>
      <input type="date" value={date} onChange={(e)=>{setDate(e.target.value)}} className="input-date" />
      <button onClick={CalculateAgeonly} className="btn-calc">Calculate Age</button>
      <p className="error-msg">{Error}</p>
      {TotalDays &&       <p className="age-result">{TotalDays.years} Years, {TotalDays.months} Month, {TotalDays.days} Days</p>
}
    </div>
    </div>
  );
};

export default CalculateAge;