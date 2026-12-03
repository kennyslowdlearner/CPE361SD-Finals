// PUT THIS FILE AT: src/components/EnrollmentContext.tsx
// Personal feature: a running total of enrolled units shared by all cards.
"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface EnrollmentContextValue {
  totalUnits: number;
  changeUnits: (delta: number) => void;
}

const EnrollmentContext = createContext<EnrollmentContextValue | null>(null);

export function EnrollmentProvider({ children }: { children: ReactNode }) {
  const [totalUnits, setTotalUnits] = useState(0);

  const changeUnits = (delta: number) => {
    setTotalUnits((prev) => prev + delta);
  };

  return (
    <EnrollmentContext.Provider value={{ totalUnits, changeUnits }}>
      {children}
    </EnrollmentContext.Provider>
  );
}

export function useEnrollment() {
  const ctx = useContext(EnrollmentContext);
  if (!ctx) throw new Error("useEnrollment must be used inside EnrollmentProvider");
  return ctx;
}

export function UnitsTotal() {
  const { totalUnits } = useEnrollment();
  return (
    <p className="mb-4 text-lg font-semibold text-emerald-400">
      Enrolled units: {totalUnits}
    </p>
  );
}
