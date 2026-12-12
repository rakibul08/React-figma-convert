

const Cards = ({ text, paragrap, className = "" }) => {
  return (
    <div
      className={`bg-[#111827] p-5 sm:p-6 rounded-xl border border-[#1E293B] hover:border-[#243049] transition-colors w-full ${className}`}
    >
      <p className="text-[#F1F5F9] text-3xl sm:text-4xl mb-2 font-bold tracking-tight">
        {text}
        <span className="text-[#22C55E]">+</span>
      </p>
      <p className="text-[#94A3B8] text-sm font-normal">{paragrap}</p>
    </div>
  )
}

export default Cards