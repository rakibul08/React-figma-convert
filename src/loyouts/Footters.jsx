import Container from "../commponents/Container"
import Flex from "../commponents/Flex"
import Image from "../commponents/Image"
import footer from "../assets/logo.png"
function Footters() {
  return (
    <div className={"py-8.75 bg-[#243049]"}>
      <Container>

      <Flex className={"justify-between"}>
        <div className="">
         <Image ImgSrc={footer}/>
        </div>

        <div className="">
          <p className={"text-[#94A3B8] text-sm font-normal"}>© 2026 Rakibul. Built with React, Node.js & lots of ☕</p>
        </div>
        <div className="">
          <ul className={"flex items-center gap-5 text-[#94A3B8] text-sm"}>
            <li>GitHub</li>
            <li>LinkedIn</li>
            <li>Twitter</li>
            <li>Resume</li>
          </ul>
        </div>



      </Flex>
      </Container>
    </div>
  )
}

export default Footters