import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default function TrackDetails() {
  const router = useRouter();
  const { id } = router.query;
  const [track, setTrack] = useState(null);

  useEffect(() => {
    if (id) {
      fetch(`/api/tracks?id=${id}`)
        .then((res) => res.json())
        .then((data) => setTrack(data));
    }
  }, [id]);

  if (!track) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">{track.title}</h1>
      <p><strong>Artist:</strong> {track.artist}</p>
      <p><strong>Release Date:</strong> {track.releaseDate}</p>
      <p><strong>Genre:</strong> {track.genre}</p>
      <p><strong>Status:</strong> {track.status}</p>
    </div>
  );
}