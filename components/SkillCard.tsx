"use client";
import { useState } from "react";

interface SkillCardProps {
  name: string;
  description: string;
}

export default function SkillCard({ name, description }: SkillCardProps) {
  const [rating, setRating] = useState(1);

  const getCategory = (r: number) => {
    if (r <= 3) return { text: "Beginner", color: "text-red-600" };
    if (r <= 6) return { text: "Competent", color: "text-yellow-600" };
    if (r <= 8) return { text: "Expert", color: "text-blue-600" };
    return { text: "Master", color: "text-green-600" };
  };

  const category = getCategory(rating);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">
      <h3 className="text-2xl font-bold text-gray-800 mb-2">{name}</h3>
      <p className="text-gray-600 mb-6">{description}</p>
      
      <div className="space-y-4">
        <input
          type="range"
          min="1"
          max="10"
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer"
        />
        <div className="flex justify-between items-center">
          <span className="text-3xl font-bold text-gray-800">{rating}</span>
          <span className={`text-2xl font-bold ${category.color}`}>
            {category.text}
          </span>
        </div>
      </div>
    </div>
  );
}