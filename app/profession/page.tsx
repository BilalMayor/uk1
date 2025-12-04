import ProfessionCard from "@/components/ProfessionCard";
import { professions } from "@/data/professions";

export default function ProfessionList() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Profession
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Jelajahi berbagai profesi menarik di bidang Software Engineering beserta gaji dan deskripsinya
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {professions.map((prof) => (
            <ProfessionCard key={prof.id} profession={prof} />
          ))}
        </div>
      </div>
    </div>
  );
}