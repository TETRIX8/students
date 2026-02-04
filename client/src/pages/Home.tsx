import StudentCard from "@/components/StudentCard";
import { students } from "@/data/students";

/**
 * Student Profiles Page
 * 
 * Design Philosophy: Clean, professional, and accessible
 * - Elegant typography hierarchy with clear visual separation
 * - Smooth interactions with hover states and transitions
 * - Responsive layout that works on all screen sizes
 * - Focus on readability and content clarity
 */
export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      {/* Header Section */}
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="container py-12">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-3">
              Характеристики учеников
            </h1>
            <p className="text-lg text-slate-600">
              Нажимайте на имя ученика, чтобы прочитать его полную характеристику
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-12">
        <div className="max-w-4xl">
          {/* Students Grid */}
          <div className="space-y-3">
            {students.map((student) => (
              <StudentCard
                key={student.id}
                name={student.name}
                characteristic={student.characteristic}
              />
            ))}
          </div>

          {/* Footer Note */}
          <div className="mt-16 pt-8 border-t border-slate-200">
            <p className="text-sm text-slate-600 text-center">
              Всего учеников: <span className="font-semibold text-slate-900">{students.length}</span>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
