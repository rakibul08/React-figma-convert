


import browserMock from "../assets/Browser Mock (1).png"

const Common = ({
  name,
  summry,
  React,
  redux,
  node,
  mongo,
  ImgSrc,
  gradientClass = "from-[#21C45E] to-[#0F756E]",
}) => {
  const tags = [React, redux, node, mongo].filter(Boolean)

  return (
    <article className="bg-[#111827] border border-[#1E293B] hover:border-[#243049] transition-colors w-full rounded-2xl overflow-hidden flex flex-col">
      <div className={`bg-gradient-to-r ${gradientClass} px-5 pt-5 sm:px-8 sm:pt-8 overflow-hidden`}>
        <img
          className="w-full h-auto rounded-t-lg object-cover block shadow-xl"
          src={ImgSrc || browserMock}
          alt={name}
        />
      </div>

      <div className="w-full bg-[#111827] p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
        <div>
          <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row lg:items-start justify-between gap-2 lg:gap-3">
            <h3 className="text-[#F1F5F9] text-lg sm:text-xl font-bold leading-snug">
              {name}
            </h3>

            <ul className="flex gap-3.5 items-center shrink-0 pt-0.5">
              <li className="text-xs font-medium text-[#22C55E] cursor-pointer hover:underline">
                Live ↗
              </li>
              <li className="text-xs font-medium text-[#CBD5E1] cursor-pointer hover:underline">
                GitHub ↗
              </li>
            </ul>
          </div>
          <p className="text-[#94A3B8] text-sm font-normal leading-relaxed mt-2.5">
            {summry}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {tags.map((tag, idx) => (
            <span
              key={idx}
              className="text-xs font-medium bg-[#1A2235] border border-[#243049] rounded-md text-[#CBD5E1] px-3 py-1"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}

export default Common