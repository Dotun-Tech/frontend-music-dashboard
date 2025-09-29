let tracks = [
  { id: "1", title: "Dreamscape", artist: "Nova", releaseDate: "2023-01-01", genre: "Pop", status: "Published" },
  { id: "2", title: "Nightfall", artist: "Luna", releaseDate: "2023-02-15", genre: "Hip-Hop", status: "Pending" },
];

export default function handler(req, res) {
  const { id } = req.query;
  if (id) {
    const track = tracks.find((t) => t.id === id);
    res.status(200).json(track || {});
  } else {
    res.status(200).json(tracks);
  }
}