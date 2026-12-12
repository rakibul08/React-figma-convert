import Container from "../commponents/Container"
import Flex from "../commponents/Flex"
import Image from "../commponents/Image"
import footer from "../assets/Logo.png"

function Footters() {
  return (
    <footer className="py-7 sm:py-8 bg-[#0A0F1C] border-t border-[#1E293B]">
      <Container>
        <Flex className="flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <div className="shrink-0">
            <Image className="h-7 w-auto mx-auto md:mx-0" ImgSrc={footer} ImgAlt="Rakibul Logo" />
          </div>

          <div>
            <p className="text-[#64748B] text-xs sm:text-sm font-normal">
              © 2026 Rakibul. Built with React, Node.js & lots of ☕
            </p>
          </div>

          <div className="shrink-0">
            <ul className="flex flex-wrap justify-center items-center gap-4 lg:gap-6 text-[#94A3B8] text-xs sm:text-sm whitespace-nowrap">
              <li className="hover:text-[#F1F5F9] transition-colors cursor-pointer">GitHub</li>
              <li className="hover:text-[#F1F5F9] transition-colors cursor-pointer">LinkedIn</li>
              <li className="hover:text-[#F1F5F9] transition-colors cursor-pointer">Twitter</li>
              <li className="hover:text-[#F1F5F9] transition-colors cursor-pointer">Resume</li>
            </ul>
          </div>
        </Flex>
      </Container>
    </footer>
  )
}

export default Footters