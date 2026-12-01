/** "Paid program · ₹2,000" badge shown on every internship. */
export function PaidTag({ fee, className = "" }: { fee: string; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-[#F5D58A] bg-[#FFF6DD] px-2.5 py-1 text-xs font-bold text-[#8A5A00] ${className}`}
    >
      <svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 4h10M7 9h10M10 4c4 0 5 2.5 5 5s-2 5-6 5H7l7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      Paid program · {fee}
    </span>
  );
}
