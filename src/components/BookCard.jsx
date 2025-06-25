import React from "react";

export default function BookCard({ name, author, img, description }) {
  return (
    <div className="w-[634px] h-[158px] flex items-start bg-white shadow-md rounded-lg p-4 mb-6 hover:shadow-lg transition">
      <img
        src={img}
        alt={name}
        className="w-24 h-32 object-cover rounded mr-6"
      />
      <div>
        <h2 className="text-[24px] font-semibold mb-1">{name}</h2>
        <p className="text-[12px] text-gray-600 mb-4">{author}</p>
        <p className="text-[12px] text-black">{description}</p>
      </div>
    </div>
  );
}
