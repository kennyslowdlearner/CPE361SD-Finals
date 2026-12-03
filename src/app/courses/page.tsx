// PUT THIS FILE AT: src/app/courses/page.tsx
// No "use client" here: this page stays a Server Component.
import CourseCard from "@/components/CourseCard";
import { EnrollmentProvider, UnitsTotal } from "@/components/EnrollmentContext";
import PaymentSummary from "@/components/PaymentSummary";

export default function CoursesPage() {
  const courses = [
    { id: "c1", code: "CPEPE361", title: "Software Dev 1", units: 3 },
    { id: "c2", code: "CPE363", title: "Software Design", units: 3 },
    { id: "c3", code: "ES085", title: "Computer Prog 2", units: 2 },
    { id: "c4", code: "CPE463", title: "Computer Arch", units: 4 },
  ];

  return (
    <main className="p-4 sm:p-8">
      <h1 className="page-title mb-4 text-2xl font-bold">My CPE Load</h1>

      <EnrollmentProvider>
        <UnitsTotal />
        <PaymentSummary />
        {/* 1 column on phones, 2 columns from small screens up */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              code={course.code}
              title={course.title}
              units={course.units}
            />
          ))}
        </div>
      </EnrollmentProvider>
    </main>
  );
}
