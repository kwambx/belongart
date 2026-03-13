import { Link } from "react-router";
import lilly from "../assets/images/lilly.jpg";
import nature from "../assets/images/nature.jpg";
import electra from "../assets/images/electra.jpg";
import parenthood from "../assets/images/parenthood.jpg";
import trudy from "../assets/images/trudy.jpg";
import future from "../assets/images/future.jpg";
import buble from "../assets/images/buble.jpg";
import town from "../assets/images/town.jpg";
import wave from "../assets/images/wave.jpg";
import girl from "../assets/images/girl.jpg";
import giraffe from "../assets/images/giraffe.jpg";

function Portfolio() {
  const artists = [
    {
      id: 1,
      name: "Alex Mwangi",
      story: "Painting gave me a second chance, to educate and inspire others.",
      artworks: [
        { id: 101, title: "Hope", img: lilly },
        { id: 102, title: "environment", img: nature },
        { id: 103, title: "enclose", img: buble },
        { id: 104, title: "reflect", img: town },
      ],
    },
    {
      id: 2,
      name: "Sophia Kamau",
      story: "My art explores the harmony between nature and human emotions, blending vibrant colors with serene landscapes.",
      artworks: [
        { id: 201, title: "Ocean Whisper", img: trudy },
        { id: 202, title: "Evening view", img:future },
        { id: 203, title: "Golden Horizon", img: parenthood },
      ],
    },
    {
      id: 3,
      name: "Elizabeth Lucy",
      story: "I capture everyday life in bold strokes and vivid colors, celebrating culture and community.",
      artworks: [
        { id: 301, title: "Market Day", img: girl },
        { id: 302, title: "Forest Dreams", img: giraffe },
        { id: 303, title: "Abstract Colors", img: wave },
      ],
    },
  ];

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      {artists.map((artist) => (
        <div key={artist.id} className="mb-12">
          <h2 className="text-3xl font-bold mb-4">{artist.name}</h2>
          <p className="mb-6 text-gray-700">{artist.story}</p>

          <h3 className="text-2xl font-semibold mb-4">Collection</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {artist.artworks.map((art) => (
              <Link key={art.id} to={`/product/${art.id}`}>
                <img
                  src={art.img}
                  alt={art.title}
                  className="w-full h-48 object-cover rounded shadow"
                />
                <p className="mt-2 text-center">{art.title}</p>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Portfolio;


// import { useState,useEffect} from "react"

// function Portfolio() {
//   const [portfolio, setPortfolio] = useState(null);

//   useEffect(() => {
//     fetch("http://127.0.0.1:8000/api/portfolio/my_portfolio/", {
//       headers: {
//         Authorization: `Bearer ${localStorage.getItem("access_token")}`
//       }
//     })
//       .then((res) => res.json())
//       .then((data) => setPortfolio(data))
//       .catch((err) => console.error("Error fetching portfolio:", err));
//   }, []);

//   if (!portfolio) return <p>Loading...</p>;

//   return (
//     <div className="p-8">
//       <h1 className="text-4xl font-bold">{portfolio.artist_name}</h1>
//       <p className="italic mt-2">"{portfolio.quote}"</p>
//       <p className="mt-4">{portfolio.bio}</p>

//       <h2 className="text-2xl font-bold mt-6">Collection</h2>
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
//         {portfolio.artworks?.map((art) => (
//           <div key={art.id} className="border p-4 rounded shadow">
//             <img
//               src={`http://127.0.0.1:8000${art.image}`}
//               alt={art.title}
//               className="w-full h-48 object-cover mb-2"
//             />
//             <h3 className="font-semibold">{art.title}</h3>
//             <p className="text-gray-600">{art.description}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
// export default Portfolio