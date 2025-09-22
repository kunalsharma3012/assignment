"use client"
import React, { useEffect, useState } from 'react';

export default function Example() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('https://lichess.org/api/user/shadowking78')
      .then(res => res.json())
      .then(setData);
  }, []);

  if (!data) return <div>Loading...</div>;

  // Extract data
  const username = data.username;
  const bio = data.profile?.bio || "No bio available";
  const gamesPlayed = data.count?.all || 0;
  const ratings = data.perfs || {};
  const profileImage = data.profile?.image || "https://ui-avatars.com/api/?name=" + username;

  return (
    <div className="p-6 bg-gray-900 text-white rounded-lg max-w-md mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4">{username}</h1>
      <img
        src={profileImage}
        alt="Profile"
        className="w-24 h-24 rounded-full mb-4"
      />
      <p className="mb-2"><strong>Bio:</strong> {bio}</p>
      <p className="mb-2"><strong>Games Played:</strong> {gamesPlayed}</p>
      <div className="mb-2">
        <strong>Ratings:</strong>
        <ul className="ml-4">
          <li>UltraBullet: {ratings.ultraBullet?.rating || "N/A"}</li>
          <li>Bullet: {ratings.bullet?.rating || "N/A"}</li>
          <li>Blitz: {ratings.blitz?.rating || "N/A"}</li>
          <li>Rapid: {ratings.rapid?.rating || "N/A"}</li>
          <li>Classical: {ratings.classical?.rating || "N/A"}</li>
          <li>Puzzle: {ratings.puzzle?.rating || "N/A"}</li>
        </ul>
      </div>
    </div>
  );
}