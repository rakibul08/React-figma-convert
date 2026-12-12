
export const Heading = ({ text, className = "" }) => {
  return (
    <h2
      className={`text-3xl sm:text-4xl lg:text-[42px] text-[#F1F5F9] font-bold tracking-tight leading-tight mt-2 mb-3 ${className}`}
    >
      {text}
    </h2>
  )
}
