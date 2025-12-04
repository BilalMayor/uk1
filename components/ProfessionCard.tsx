"use client";
import Link from "next/link";
import { useState } from "react";
import { Heart } from "lucide-react";

interface ProfessionCardProps {
  profession: {
    id: number;
    title: string;
    salaryRange: { min: number; max: number; currency: string };
  };
}

export default function ProfessionCard({ profession }: ProfessionCardProps) {
  const [liked, setLiked] = useState(false);

  const formatSalary = (num: number) => {
    return new Intl.NumberFormat("id-ID").format(num);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition">
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <Link
            href={`/profession/${profession.id}`}
            className="text-2xl font-bold text-gray-800 hover:text-red-600 transition"
          >
            {profession.title}
          </Link>
          <button
            onClick={() => setLiked(!liked)}
            className="p-2 rounded-full hover:bg-gray-100 transition"
          >
            <Heart className={`w-6 h-6 ${liked ? "fill-red-500 text-red-500" : "text-gray-400"}`} />
          </button>
        </div>
        <p className="text-2xl font-bold text-green-600">
          {formatSalary(profession.salaryRange.min)} - {formatSalary(profession.salaryRange.max)}{" "}
          <span className="text-sm font-normal text-gray-500">{profession.salaryRange.currency}</span>
        </p>
      </div>
    </div>
  );
}