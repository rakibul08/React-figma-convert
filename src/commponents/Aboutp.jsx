

import { Check } from "lucide-react"

function Aboutp({ ptag, className = "" }) {
  return (
    <p className={`flex items-start gap-3 text-[#E2E8F0] text-sm sm:text-[15px] leading-relaxed ${className}`}>
      <Check size={16} className="text-[#22C55E] shrink-0 mt-1" aria-hidden="true" />
      <span>{ptag}</span>
    </p>
  )
}

export default Aboutp