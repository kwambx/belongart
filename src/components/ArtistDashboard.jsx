import { useState, useEffect } from "react";


function saveArtistData(artist) {
  localStorage.setItem("artistData", JSON.stringify(artist));
}

function getArtistData() {
  const stored = localStorage.getItem("artistData");
  return stored ? JSON.parse(stored) : null;
}

function addArtwork(artist, newArt) {
  const updated = {
    ...artist,
    artworks: [...artist.artworks, newArt],
  };
  localStorage.setItem("artistData", JSON.stringify(updated));
  return updated;
}

function clearArtistData() {
  localStorage.removeItem("artistData");
  localStorage.removeItem("access_token");
}


function Dashboard() {
  const [artist, setArtist] = useState(null);
  const [title, setTitle] = useState("");
  const [img, setImg] = useState("");

  useEffect(() => {
    const stored = getArtistData();
    if (stored) {
      setArtist(stored);
    }
  }, []);

  const handleAddArtwork = () => {
    if (!title || !img) return;
    const newArt = { id: Date.now(), title, img };
    const updated = addArtwork(artist, newArt);
    setArtist(updated);
    setTitle("");
    setImg("");
  };

  const handleLogout = () => {
    clearArtistData();
    setArtist(null);
  };

  if (!artist) {
    return <p>No artist logged in. Please log in first.</p>;
  }

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-bold mb-4">{artist.name}'s Dashboard</h2>
      <p className="mb-6">{artist.story}</p>

      <h3 className="text-xl mb-2">Add New Artwork</h3>
      <div className="mb-4">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2 mr-2"
        />
        <input
          type="text"
          placeholder="Image path"
          value={img}
          onChange={(e) => setImg(e.target.value)}
          className="border p-2 mr-2"
        />
        <button
          onClick={handleAddArtwork}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Add
        </button>
      </div>

      <h3 className="text-xl mt-6 mb-2">My Artworks</h3>
      <ul className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {artist.artworks.map((art) => (
          <li key={art.id} className="text-center">
            <img
              src={art.img}
              alt={art.title}
              className="w-full h-48 object-cover rounded shadow"
            />
            <p className="mt-2">{art.title}</p>
          </li>
        ))}
      </ul>

      <button
        onClick={handleLogout}
        className="mt-6 bg-red-500 text-white px-4 py-2 rounded"
      >
        Logout
      </button>
    </div>
  );
}

export default Dashboard;
