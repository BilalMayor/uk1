export interface Skill {
  id: number;
  name: string;
  description: string;
}

export const skills: Skill[] = [
  { id: 1, name: "HTML & CSS", description: "Membuat struktur dan tampilan website yang responsif dan menarik." },
  { id: 2, name: "JavaScript / TypeScript", description: "Bahasa pemrograman utama untuk web interaktif." },
  { id: 3, name: "React / Next.js", description: "Framework modern untuk membangun UI yang cepat." },
  { id: 4, name: "Git & GitHub", description: "Version control dan kolaborasi tim." },
  { id: 5, name: "UI/UX Design", description: "Merancang antarmuka yang user-friendly." },
  { id: 6, name: "Database (MySQL)", description: "Mengelola dan menyimpan data aplikasi." },
];