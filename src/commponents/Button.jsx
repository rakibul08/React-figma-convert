const Button = ({ btn, className = "", onClick, type = "button", ...props }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex items-center justify-center bg-[#111827] rounded-lg text-[#F1F5F9] border border-[#1E293B] py-2.5 px-5 sm:py-3 sm:px-6 text-sm font-medium cursor-pointer transition-all duration-200 ${className}`}
      {...props}
    >
      {btn}
    </button>
  )
}

export default Button