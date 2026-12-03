"use client";

import { useState } from "react";
import { useEnrollment } from "@/components/EnrollmentContext";

const RATE_PER_UNIT = 1500; // replace with your school's rate per unit

const peso = (n: number) =>
  n.toLocaleString("en-PH", { style: "currency", currency: "PHP" });

export default function PaymentSummary() {
  const { totalUnits } = useEnrollment();
  const [percent, setPercent] = useState(30);
  const [installments, setInstallments] = useState(3);

  const total = totalUnits * RATE_PER_UNIT;
  const downpayment = Math.round((total * percent) / 100);
  const balance = total - downpayment;
  const perInstallment = Math.ceil(balance / installments);

  return (
    <section className="mb-6 rounded-lg border border-slate-700 p-4">
      <h2 className="mb-3 text-lg font-bold">Downpayment Settlement</h2>

      <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="text-sm">
          Downpayment: {percent}%
          <input
            type="range" min={10} max={100} step={5}
            value={percent}
            onChange={(e) => setPercent(Number(e.target.value))}
            className="mt-1 w-full"
          />
        </label>
        <label className="text-sm">
          Installments for balance
          <select
            value={installments}
            onChange={(e) => setInstallments(Number(e.target.value))}
            className="mt-1 w-full rounded-md border border-slate-600 bg-transparent px-3 py-2"
          >
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n} className="text-black">{n}</option>
            ))}
          </select>
        </label>
      </div>

      {totalUnits === 0 ? (
        <p className="text-slate-400">Enroll in a course to see your payment.</p>
      ) : (
        <ul className="space-y-1 text-sm">
          <li>Tuition ({totalUnits} units): <b>{peso(total)}</b></li>
          <li>Pay now: <b className="text-emerald-400">{peso(downpayment)}</b></li>
          <li>Remaining balance: <b>{peso(balance)}</b></li>
          {balance > 0 && (
            <li>Per installment: <b>{peso(perInstallment)}</b> x {installments}</li>
          )}
        </ul>
      )}
    </section>
  );
}