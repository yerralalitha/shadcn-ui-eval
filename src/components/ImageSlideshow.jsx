import { useState } from "react";

const images = [
  "https://via.placeholder.com/400x200?text=Image+1",
  "https://via.placeholder.com/400x200?text=Image+2",
  "https://via.placeholder.com/400x200?text=Image+3",
];

export default function ImageSlideshow() {
  const [index, setIndex] = useState(0);

  return (
    <div className="bg-white p-4 rounded shadow text-center">
      <h2 className="text-xl font-bold mb-3">Image Slideshow</h2>

      <img
        src={images[index]}
        alt="slide"
        className="mx-auto mb-3 rounded"
      />

      <div className="space-x-2">
        <button
          className="bg-gray-300 px-3 py-1 rounded"
          onClick={() =>
            setIndex(index === 0 ? images.length - 1 : index - 1)
          }
        >
          Previous
        </button>

        <button
          className="bg-gray-300 px-3 py-1 rounded"
          onClick={() =>
            setIndex(index === images.length - 1 ? 0 : index + 1)
          }
        >
          Next
        </button>
      </div>
    </div>
  );
}