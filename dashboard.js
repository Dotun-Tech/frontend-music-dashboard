import { useEffect, useState } from "react";
import Link from "next/link";

export default function Dashboard() {
  const [tracks, setTracks] = useState([]);

  useEffect(() => {
    fetch("/api/tracks")
      .then((res) => res.json())
      .then((data) => setTracks(data));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <Link href="/upload">
        <button className="bg-green-500 text-white px-4 py-2 rounded mb-4">
          + Upload New Track
        </button>
      </Link>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">Title</th>
            <th className="p-2 border">Artist</th>
            <th className="p-2 border">Release Date</th>
            <th className="p-2 border">Status</th>
          </tr>
        </thead>
        <tbody>
          {tracks.map((track) => (
            <tr key={track.id} className="text-center">
              <td className="p-2 border">
                <Link href={`/track/${track.id}`}>{track.title}</Link>
              </td>
              <td className="p-2 border">{track.artist}</td>
              <td className="p-2 border">{track.releaseDate}</td>
              <td className="p-2 border">{track.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}