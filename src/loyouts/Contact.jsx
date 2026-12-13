import { Mail, MapPin } from "lucide-react"
import Container from "../commponents/Container"
import Flex from "../commponents/Flex"
import { Heading } from "../commponents/Heading"
import Button from "../commponents/Button"

const Contact = () => {
  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24 bg-[#0A0F1C] scroll-mt-24">
      <Container>
        <div className="bg-linear-to-r from-[#111827] via-[#0F1E22] to-[#0D3324] border border-[#1E293B] rounded-3xl p-6 sm:p-10 lg:p-14">
          <Flex className="flex-col lg:flex-row gap-10 lg:gap-12 items-start lg:items-center">
            <div className="w-full lg:w-1/2">
              <p className="text-[#22C55E] text-sm font-mono font-medium">// get in touch</p>
              <Heading
                className="leading-tight"
                text={"Have a project in mind? Let's build it together."}
              />
              <p className="text-[#94A3B8] leading-relaxed text-sm sm:text-base font-normal max-w-md mb-7">
                I'm currently open to freelance projects and full-time opportunities. Drop a message and I'll get back within 24 hours.
              </p>

              <div className="space-y-4">
                <p className="flex gap-3.5 items-center text-sm sm:text-base font-medium text-[#F1F5F9] break-all sm:break-normal">
                  <span className="w-10 h-10 flex items-center justify-center rounded-lg text-[#22C55E] bg-[#0A0F1C]/80 border border-[#1E293B] shrink-0">
                    <Mail size={18} />
                  </span>
                  <span className="min-w-0">rakibul0001a@gmail.com</span>
                </p>
                <p className="flex gap-3.5 items-center text-sm sm:text-base font-medium text-[#F1F5F9]">
                  <span className="w-10 h-10 flex items-center justify-center rounded-lg text-[#22C55E] bg-[#0A0F1C]/80 border border-[#1E293B] shrink-0">
                    <MapPin size={18} />
                  </span>
                  <span className="min-w-0">Dhaka, Bangladesh · Open to remote,ON site</span>
                </p>
              </div>
            </div>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="w-full lg:w-1/2 bg-[#0A0F1C]/90 border border-[#1E293B] rounded-2xl p-6 sm:p-7"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#94A3B8] text-xs sm:text-sm font-medium mb-1.5">
                    Your name
                  </label>
                  <input
                    type="text"
                    className="text-[#F1F5F9] placeholder-[#64748B] text-sm px-3.5 py-2.5 rounded-lg border border-[#243049] w-full bg-[#111827] focus:outline-none focus:border-[#22C55E] transition-colors"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="block text-[#94A3B8] text-xs sm:text-sm font-medium mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    className="text-[#F1F5F9] placeholder-[#64748B] text-sm px-3.5 py-2.5 rounded-lg border border-[#243049] w-full bg-[#111827] focus:outline-none focus:border-[#22C55E] transition-colors"
                    placeholder="Enter Your Gmail"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-[#94A3B8] text-xs sm:text-sm font-medium mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  className="w-full text-[#F1F5F9] placeholder-[#64748B] border border-[#243049] text-sm px-3.5 py-2.5 rounded-lg bg-[#111827] focus:outline-none focus:border-[#22C55E] transition-colors"
                  placeholder="Project inquiry"
                />
              </div>

              <div className="mt-4">
                <label className="block text-[#94A3B8] text-xs sm:text-sm font-medium mb-1.5">
                  Message
                </label>
                <textarea
                  rows={4}
                  className="w-full px-3.5 py-2.5 border border-[#243049] text-sm text-[#F1F5F9] placeholder-[#64748B] rounded-lg bg-[#111827] resize-y focus:outline-none focus:border-[#22C55E] transition-colors"
                  placeholder="Tell me about your project..."
                />
              </div>

              <Button
                type="submit"
                className="w-full mt-5 !bg-[#22C55E] hover:!bg-[#16A34A] !border-[#22C55E] hover:!border-[#16A34A] rounded-lg !text-[#05130A] font-semibold"
                btn={"Send Message"}
              />
            </form>
          </Flex>
        </div>
      </Container>
    </section>
  )
}

export default Contact