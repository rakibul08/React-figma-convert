

const Cards = ({text,paragrap}) => {
  return (
    <div className={"bg-[#243049] p-3.5 shadow rounded w-[22%] border border-[#111827]" }>
    <h1 className={"text-white text-4xl mb-4"}>{text}<span className={"text-green-400"}>+</span></h1>
    <p className={"text-[#94A3B8] text-base"}>{paragrap}</p>
</div>
  )
}

export default Cards