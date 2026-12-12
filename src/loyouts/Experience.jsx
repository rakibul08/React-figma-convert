import Container from "../commponents/Container"
import { Heading } from "../commponents/Heading"

const EXPERIENCES = [
  {
    period: "2022 — 2024",
    role: "Senior MERN Stack Developer ",
    company: "PixelCraft Agency · Dhaka",
    summary:
      "Leading development of a multi-tenant SaaS platform serving 20k+ users. Re-architected the Node.js API with caching & indexing, cutting response times by 60%. Mentoring 4 junior developers.",
    bordered: true,
  },
  {
    period: "2022 — 2024",
    role: "Senior MERN Stack Developer ",
    company: "PixelCraft Agency · Dhaka",
    summary:
      "Leading development of a multi-tenant SaaS platform serving 20k+ users. Re-architected the Node.js API with caching & indexing, cutting response times by 60%. Mentoring 4 junior developers.",
    bordered: false,
  },
  {
    period: "2022 — 2024",
    role: "Senior MERN Stack Developer ",
    company: "PixelCraft Agency · Dhaka",
    summary:
      "Leading development of a multi-tenant SaaS platform serving 20k+ users. Re-architected the Node.js API with caching & indexing, cutting response times by 60%. Mentoring 4 junior developers.",
    bordered: true,
  },
]

const Experience = () => {
  return (
    <section id="experience" className="bg-[#0A0F1C] text-[#F1F5F9] py-16 sm:py-20 lg:py-24 scroll-mt-24">
      <Container>
        <div>
          <p className="text-sm font-mono font-medium text-[#22C55E]">// experience</p>
          <Heading text={"Where I've worked"} />
        </div>

        <div className="mt-10 border-y border-[#1E293B] divide-y divide-[#1E293B]">
          {EXPERIENCES.map((exp, idx) => (
            <div key={idx} className="py-7 sm:py-8">
              <div className="flex flex-col md:flex-row md:items-start gap-2.5 md:gap-10 lg:gap-14">
                <p className="text-xs sm:text-sm font-mono md:w-44 lg:w-52 shrink-0 font-medium text-[#22C55E] md:pt-1">
                  {exp.period}
                </p>
                <div className="flex-1">
                  <h3 className="text-lg sm:text-xl font-bold text-[#F1F5F9] leading-snug">
                    {exp.role}
                  </h3>
                  <p className="text-sm font-medium text-[#38BDF8] mt-1">
                    {exp.company}
                  </p>
                  <p className="text-sm sm:text-[15px] font-normal text-[#94A3B8] mt-3 leading-relaxed max-w-3xl">
                    {exp.summary}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Experience