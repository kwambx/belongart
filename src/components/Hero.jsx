import { useState,useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

 function Hero({ images ,interval=5000}) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevImage = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

    useEffect(() => {
    const timer = setInterval(() => {
      nextImage();
    }, interval);

    return () => clearInterval(timer); 
  }, [currentIndex, interval]);


  return (
    <div className="relative w-full h-125 overflow-hidden">
      
      <img
        src={images[currentIndex]}
        alt="Artwork"
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
      />

    
      <div className="absolute inset-0 flex flex-col items-center justify-start text-center text-white px-6">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">LET YOUR WALLS TELL THE STORY</h1>
        <p className="text-lg md:text-xl mb-6">
      GET A MASTERPIECE OF ART CURATED WITH TALENT AND LOVE
        </p>
        <button className="bg-white text-black px-6 py-2 rounded-lg font-semibold hover:bg-gray-200">
          FIND YOUR PIECE
        </button>
      </div>

    
      {images.length > 1 && (
        <>
          <button
            onClick={prevImage}
            className="absolute bottom-6 right-16 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={nextImage}
            className="absolute bottom-6 right-6 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70"
          >
            <ChevronRight size={20} />
          </button>
        </>
      )}
    </div>
  );
}
export default Hero