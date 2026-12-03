// PUT THIS FILE AT: src/components/CourseCard.tsx
"use client"; // needed because this file uses useState and onClick

import { useState } from "react";
import { useEnrollment } from "@/components/EnrollmentContext";

interface CourseCardProps {
  code: string;
  title: string;
  units: number;
}



export default function CourseCard({ code, title, units }: CourseCardProps) 
{
  // each card has its own true/false state, so cards toggle independently
  const [isEnrolled, setIsEnrolled] = useState(false);
  const { changeUnits } = useEnrollment();

  const handleClick = () => {
    const next = !isEnrolled;
    setIsEnrolled(next);
    // personal feature: tell the running total to go up or down
    changeUnits(next ? units : -units);
  };

    return (
    <div
      className={`course-card p-4 rounded-lg border ${
        isEnrolled ? "border-emerald-500 bg-emerald-500/10" : "border-slate-700"
      }`}
    >
      <h3 className="text-lg font-bold">
        {code}: {title}
      </h3>
      <p className="text-slate-400">{units} units</p>

      <button
        onClick={handleClick}
        className="mt-3 w-full rounded-md bg-sky-600 px-4 py-3 font-semibold text-white transition hover:bg-sky-700 active:scale-95"
      >
        {isEnrolled ? "Enrolled (Click to Drop)" : "Enroll Now"}
      </button>
    </div>
  );


}