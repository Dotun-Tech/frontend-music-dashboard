import { useState } from "react";
import { useRouter } from "next/router";

export default function Upload() {
  const [form, setForm] = useState({
    title: "",
    artist: "",
    releaseDate: "",
    genre: "",
  });

  const router = useRouter();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // In real app, POST to API
    alert(`Track "${form.title}" uploaded!`);
    router.push("/dashboard");
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4">Upload New Track</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input name="title" placeholder="Track Title" className="border p-2 w-full"
          value={form.title} onChange={handleChange} required />
        <input name="artist" placeholder="Artist Name" className="border p-2 w-full"
          value={form.artist} onChange={handleChange} required />
        <input type="date" name="releaseDate" className="border p-2 w-full"
          value={form.releaseDate} onChange={handleChange} required />
        <input name="genre" placeholder="Genre" className="border p-2 w-full"
          value={form.genre} onChange={handleChange} required />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          Upload
        </button>
      </form>
    </div>
  );
}