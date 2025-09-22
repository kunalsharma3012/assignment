  "use client"
import React, { useEffect, useState } from 'react';

export default function ProfileSummary() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('https://lichess.org/api/user/shadowking78')
      .then(res => res.json())
      .then(setData);
  }, []);

  if (!data) return <div>Loading...</div>;

  const username = data.username;
  const title = data.title || "No title";
  const blitz = data.perfs?.blitz?.rating || "N/A";
  const rapid = data.perfs?.rapid?.rating || "N/A";
  const classical = data.perfs?.classical?.rating || "N/A";

  return (
    <div className="p-6 bg-gray-800 text-white rounded-lg max-w-md mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4">{username}</h1>
      <p className="mb-2"><strong>Title:</strong> {title}</p>
      <div>
        <strong>Ratings:</strong>
        <ul className="ml-4">
          <li>Blitz: {blitz}</li>
          <li>Rapid: {rapid}</li>
          <li>Classical: {classical}</li>
        </ul>
      </div>
    </div>
  );
}