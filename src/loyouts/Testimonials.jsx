import Container from "../commponents/Container"
import Image from "../commponents/Image"
import star from "../assets/star.png"

const TESTIMONIALS = [
  {
    quote:
      "“Rakibul delivered our MERN app ahead of schedule. Clean code, great communication and a real eye for UX.”",
    initials: "SJ",
    name: "Sarah Johnson",
    role: "Founder, BrightCart",
  },
  {
    quote:
      "“Rakibul delivered our MERN app ahead of schedule. Clean code, great communication and a real eye for UX.”",
    initials: "SJ",
    name: "Sarah Johnson",
    role: "Founder, BrightCart",
  },
  {
    quote:
      "“Rakibul delivered our MERN app ahead of schedule. Clean code, great communication and a real eye for UX.”",
    initials: "SJ",
    name: "Sarah Johnson",
    role: "Founder, BrightCart",
  },
  {
    quote:
      "“Rakibul delivered our MERN app ahead of schedule. Clean code, great communication and a real eye for UX.”",
    initials: "SJ",
    name: "Sarah Johnson",
    role: "Founder, BrightCart",
  },
]

const Testimonials = () => {
  return (
    <section id="testimonials" className="bg-[#0A0F1C] py-16 sm:py-20 lg:py-24 scroll-mt-24">
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {TESTIMONIALS.map((item, idx) => (
            <div
              key={idx}
              className="border border-[#1E293B] hover:border-[#243049] transition-colors bg-[#111827] p-6 rounded-2xl flex flex-col justify-between gap-6"
            >
              <div>
                <Image className="h-4 w-auto object-contain" ImgSrc={star} ImgAlt="5 star rating" />
                <p className="text-[#E2E8F0] text-sm sm:text-[15px] mt-4 leading-relaxed">
                  {item.quote}
                </p>
              </div>
              <div className="flex gap-3.5 items-center">
                <p className="w-10 h-10 flex items-center justify-center shrink-0 text-[#22C55E] text-xs font-bold bg-[#1A2235] border border-[#243049] rounded-full">
                  {item.initials}
                </p>
                <div className="min-w-0">
                  <p className="text-[#F1F5F9] text-sm font-semibold">
                    {item.name}
                  </p>
                  <p className="text-xs text-[#94A3B8] font-normal mt-0.5">
                    {item.role}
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

export default Testimonials