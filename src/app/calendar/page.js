"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import listPlugin from "@fullcalendar/list";
import { auth } from "@/firebaseConfig";
import { signOut, onAuthStateChanged } from "firebase/auth";
import './calendar.css'; // Import CSS

export default function CalendarPage() {
  const router = useRouter();
  const [events, setEvents] = useState([]);
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) router.push("/auth/login");
      else setUserName(user.displayName || user.email);
    });
    return unsubscribe;
  }, [router]);

  useEffect(() => {
    const saved = localStorage.getItem("events");
    if (saved) setEvents(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("events", JSON.stringify(events));
  }, [events]);

 const handleDateClick = (info) => {
  const title = prompt("Enter event title:");
  if (!title) return;

  // Use info.date directly instead of parsing dateStr
  const start = info.date.toISOString();

  setEvents((prev) => [
    ...prev,
    { id: Date.now().toString(), title, start, color: '#3b82f6' }
  ]);
};

  const handleEventClick = (clickInfo) => {
    const action = prompt(
      `Event: "${clickInfo.event.title}"\nType 'edit' or 'delete':`
    );
    if (!action) return;
    if (action.toLowerCase() === "delete") {
      setEvents((prev) => prev.filter((e) => e.id !== clickInfo.event.id));
    } else if (action.toLowerCase() === "edit") {
      const newTitle = prompt("Enter new title:", clickInfo.event.title);
      if (!newTitle) return;
      setEvents((prev) =>
        prev.map((e) =>
          e.id === clickInfo.event.id ? { ...e, title: newTitle } : e
        )
      );
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/auth/login");
  };

  return (
    <div className="calendar-container">
      <header className="calendar-header">
        <h1>Welcome, {userName}</h1>
        <button onClick={handleLogout}>Logout</button>
      </header>
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin, listPlugin]}
        initialView="timeGridWeek"
        headerToolbar={{
          left: "prev,next today",
          center: "title",
          right: "dayGridMonth,timeGridWeek,timeGridDay,listYear",
        }}
        events={events}
        editable={true}
        selectable={true}
        selectMirror={true}
        dateClick={handleDateClick}
        eventClick={handleEventClick}
        nowIndicator={true}
        eventColor="#3b82f6"
      />
    </div>
  );
}
