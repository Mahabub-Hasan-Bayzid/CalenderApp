import React, { useState, useEffect } from "react";
import "./Calendar.css";


const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function Calendar() {
  const year = 2026;
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getFullYear() === year ? today.getMonth() : 0);
  const [events, setEvents] = useState({});
  const [selectedDate, setSelectedDate] = useState(null);
  const [note, setNote] = useState("");

  const firstDayOfMonth = new Date(year, currentMonth, 1).getDay();
  const daysInMonth = new Date(year, currentMonth + 1, 0).getDate();

  const handlePrevMonth = () => setCurrentMonth((prev) => (prev === 0 ? 11 : prev - 1));
  const handleNextMonth = () => setCurrentMonth((prev) => (prev === 11 ? 0 : prev + 1));

  const handleDayClick = (day) => {
    const dateKey = `${year}-${currentMonth + 1}-${day}`;
    setSelectedDate(dateKey);
    setNote(events[dateKey] || "");
  };

  const saveNote = () => {
    if (!selectedDate) return;
    setEvents((prev) => ({ ...prev, [selectedDate]: note }));
    setSelectedDate(null);
    setNote("");
  };

  const renderDays = () => {
    const blanks = Array.from({ length: firstDayOfMonth }, (_, i) => (
      <div key={`b${i}`} className="calendar-day blank"></div>
    ));

    const daysArray = Array.from({ length: daysInMonth }, (_, i) => {
      const day = i + 1;
      const dateKey = `${year}-${currentMonth + 1}-${day}`;
      const isToday = today.getFullYear() === year && today.getMonth() === currentMonth && today.getDate() === day;
      return (
        <div
          key={day}
          className={`calendar-day ${isToday ? "today" : ""} ${events[dateKey] ? "has-event" : ""}`}
          onClick={() => handleDayClick(day)}
        >
          {day}
        </div>
      );
    });

    return [...blanks, ...daysArray];
  };

  return (
    <div className="calendar-container">
      <div className="calendar-header">
        <button onClick={handlePrevMonth}>◀</button>
        <h2>{months[currentMonth]} {year}</h2>
        <button onClick={handleNextMonth}>▶</button>
      </div>

      <div className="calendar-weekdays">
        {daysOfWeek.map((d) => (
          <div key={d} className="calendar-weekday">{d}</div>
        ))}
      </div>

      <div className="calendar-days">{renderDays()}</div>

      {selectedDate && (
        <div className="note-modal">
          <h3>Add Note for {selectedDate}</h3>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Enter event or note"
          />
          <button onClick={saveNote}>Save</button>
        </div>
      )}
    </div>
  );
}

export default Calendar;
