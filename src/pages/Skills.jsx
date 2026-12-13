import Container from "../commponents/Container"
import Flex from "../commponents/Flex"
import { Heading } from "../commponents/Heading"

const SKILL_GROUPS = [
  {
    icon: "M",
    title: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Redux Toolkit", "Tailwind CSS", "Framer Motion"],
  },
  {
    icon: "B",
    title: "Backend",
    items: ["React", "Next.js", "TypeScript", "Redux Toolkit", "Tailwind CSS", "Framer Motion"],
  },
  {
    icon: "D",
    title: "Database",
    items: ["React", "Next.js", "TypeScript", "Redux Toolkit", "Tailwind CSS", "Framer Motion"],
  },
  {
    icon: "T",
    title: "DevOps & Tools",
    items: ["React", "Next.js", "TypeScript", "Redux Toolkit", "Tailwind CSS", "Framer Motion"],
  },
]

function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-20 lg:py-24 bg-[#0A0F1C] scroll-mt-24">
      <Container>
        <div>
          <p className="text-[#22C55E] text-sm font-mono font-medium">// tech stack</p>
          <Heading text={"Tools I use to ship"} />
          <p className="text-[#94A3B8] text-sm sm:text-base font-normal max-w-xl">
            A modern JavaScript stack, end to end — from the database to the browser.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 mt-10">
          {SKILL_GROUPS.map((group, idx) => (
            <div
              key={idx}
              className="w-full border border-[#1E293B] bg-[#111827] hover:border-[#243049] transition-colors p-6 sm:p-7 rounded-2xl flex flex-col justify-between"
            >
              <Flex className="gap-3.5 items-center">
                <span className="bg-[#0A0F1C] border border-[#1E293B] text-sm font-semibold text-[#22C55E] w-9 h-9 flex items-center justify-center rounded-lg shrink-0">
                  {group.icon}
                </span>
                <h3 className="text-lg sm:text-xl text-[#F1F5F9] font-bold">
                  {group.title}
                </h3>
              </Flex>

              <div className="mt-6 gap-2.5 flex flex-wrap">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="text-xs sm:text-sm bg-[#1A2235] border border-[#243049] rounded-lg text-[#E2E8F0] px-3.5 py-1.5 font-medium"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Skills