import Container from "../commponents/Container"
import Flex from "../commponents/Flex"
import Image from "../commponents/Image"
import aboutpng from "../assets/Photo.png"
import { Heading } from "../commponents/Heading"
import Aboutp from "../commponents/Aboutp"
import Button from "../commponents/Button"

const About = () => {
  return (
    <section id="about" className="bg-[#0A0F1C] py-16 sm:py-20 lg:py-24 scroll-mt-24">
      <Container>
        <Flex className="flex-col lg:flex-row gap-10 lg:gap-14 items-center">
          <div className="w-full max-w-[440px] lg:max-w-none lg:w-[42%]">
            <Image
              className="w-full h-auto rounded-2xl border border-[#1E293B]/60 shadow-xl"
              ImgSrc={aboutpng}
              ImgAlt="About Rakibul"
            />
          </div>
          <div className="w-full lg:w-[58%]">
            <p className="text-[#22C55E] text-sm font-mono font-medium">// about me</p>
            <Heading text={"Turning ideas into production-ready products"} />

            <p className="text-[#94A3B8] text-sm sm:text-base font-normal mt-3 mb-6 leading-relaxed">
              I'm a full-stack JavaScript developer who loves building end-to-end web applications. From designing MongoDB schemas and secure Express APIs to crafting responsive React interfaces, I own the whole journey — and I care deeply about performance, accessibility and clean, maintainable code.
            </p>

            <div className="space-y-3 mb-7">
              <Aboutp ptag={"Building scalable REST & GraphQL APIs with Node.js + Express"} />
              <Aboutp ptag={"Pixel-perfect, responsive UIs with React, Next.js & Tailwind"} />
              <Aboutp ptag={"JWT / OAuth authentication, role-based access & security best practices"} />
              <Aboutp ptag={"CI/CD, Docker and cloud deployment on AWS & Vercel"} />
            </div>

            <Button
              className="!bg-[#22C55E] !border-[#22C55E] !text-[#05130A] font-semibold hover:!bg-[#16A34A] hover:!border-[#16A34A]"
              btn={"Download Resume"}
            />
          </div>
        </Flex>
      </Container>
    </section>
  )
}

export default About