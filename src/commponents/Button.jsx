const Button = ({btn,className}) => {
  return (
    <button className={`bg-[#1A2235] rounded text-[#F1F5F9] border border-[#243049] py-3.75 px-6 ${className}`}>{btn}</button>
  )
}

export default Button