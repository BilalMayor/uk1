import { professions } from "@/data/professions";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Heart } from "lucide-react";
import Link from "next/link";

export default function ProfessionDetail({ params }: { params: { id: string } }) {
  const profession = professions.find((p) => p.id === Number(params.id));
  if (!profession) notFound();

  const formatRupiah = (num: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(num);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <Link href="/profession" className="inline-block mb-8 text-blue-600 hover:underline">
          ← Kembali ke Daftar Profesi
        </Link>

        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6">
            {profession.title}
          </h1>
          <button className="flex items-center gap-2 mx-auto bg-red-100 hover:bg-red-200 px-8 py-4 rounded-full transition">
            <Heart className="w-7 h-7 text-red-600 fill-red-600" />
            <span className="text-xl font-semibold text-red-600">Like Profession</span>
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src={profession.illustrationUrl + "?auto=format&fit=crop&w=800"}
                alt={profession.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          <div className="order-1 lg:order-2 space-y-10">
            <div className="bg-white rounded-3xl p-10 shadow-2xl">
              <p className="text-2xl text-gray-600 mb-4">Rentang Gaji</p>
              <p className="text-5xl font-bold text-green-600">
                {formatRupiah(profession.salaryRange.min)} - {formatRupiah(profession.salaryRange.max)}
              </p>
              <p className="text-lg text-gray-500 mt-2">per bulan</p>
            </div>

            <div className="bg-white rounded-3xl p-10 shadow-2xl">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Deskripsi Pekerjaan</h2>
              <p className="text-lg leading-relaxed text-gray-700">
                {profession.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}