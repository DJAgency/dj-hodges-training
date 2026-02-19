"use client";
import { useState } from "react";

export default function Home() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [progress, setProgress] = useState({});

  const videos = [
    {
      id: 1,
      title: "Welcome to DJ Hodges Agency",
      url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      quiz: "What is our core mission as an agency?"
    },
    {
      id: 2,
      title: "How to Book Appointments",
      url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      quiz: "What is the 3-step booking framework?"
    }
  ];

  const toggleComplete = (id) => {
    setProgress({ ...progress, [id]: !progress[id] });
  };

  if (!loggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-10 rounded-2xl shadow-xl w-96 text-center">
          <img src="/logo.png" alt="Agency Logo" className="mx-auto w-32 mb-4" />
          <h1 className="text-2xl font-bold text-blue-700 mb-2">
            DJ Hodges Agency
          </h1>
          <p className="text-gray-600 mb-6">Training Portal</p>

          <button
            onClick={() => setLoggedIn(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-xl w-full mb-3"
          >
            Agent Login
          </button>

          <button
            onClick={() => {
              setIsAdmin(true);
              setLoggedIn(true);
            }}
            className="bg-black text-white px-4 py-2 rounded-xl w-full"
          >
            Admin Login
          </button>
        </div>
      </div>
    );
  }

  if (isAdmin) {
    return (
      <div className="min-h-screen bg-gray-100 p-10">
        <h1 className="text-3xl font-bold text-blue-700 mb-6">
          Admin Dashboard
        </h1>
        <div className="bg-white p-6 rounded-2xl shadow-md mb-6">
          <h2 className="text-xl font-semibold mb-2">Manage Training Videos</h2>
          <p className="text-gray-600">
            Replace YouTube embed links inside the code to update videos.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h2 className="text-xl font-semibold mb-2">Team Progress</h2>
          <pre>{JSON.stringify(progress, null, 2)}</pre>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold text-blue-700 mb-6">
        DJ Hodges Agency Training
      </h1>

      <div className="bg-white p-6 rounded-2xl shadow-md mb-10">
        <h2 className="text-xl font-semibold mb-4">🗓 30 Day New Agent Roadmap</h2>
        <ul className="list-disc ml-6 text-gray-700 space-y-2">
          <li>Day 1-3: Licensing + System Setup</li>
          <li>Day 4-7: Script Mastery + Objection Handling</li>
          <li>Week 2: Live Call Reviews + Booking Practice</li>
          <li>Week 3: First 10 Appointments</li>
          <li>Week 4: Scale Activity + Close 3+ Policies</li>
        </ul>
      </div>

      {videos.map((video) => (
        <div
          key={video.id}
          className="bg-white p-6 rounded-2xl shadow-md mb-8"
        >
          <h2 className="text-xl font-semibold mb-4">{video.title}</h2>
          <iframe
            className="w-full h-96 rounded-xl mb-4"
            src={video.url}
            title={video.title}
            allowFullScreen
          ></iframe>

          <button
            onClick={() => toggleComplete(video.id)}
            className="bg-blue-600 text-white px-4 py-2 rounded-xl mb-4"
          >
            {progress[video.id] ? "Mark Incomplete" : "Mark Complete"}
          </button>

          <div className="bg-gray-50 p-4 rounded-xl">
            <h3 className="font-semibold mb-2">Optional Quiz</h3>
            <p className="text-gray-600 mb-2">{video.quiz}</p>
            <textarea
              className="w-full border rounded-lg p-2"
              placeholder="Type your answer..."
            />
          </div>
        </div>
      ))}
    </div>
  );
}