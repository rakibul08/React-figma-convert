import Button from "../commponents/Button";
import Container from "../commponents/Container";
import Flex from "../commponents/Flex";
import { GoDotFill } from "react-icons/go";
import Image from "../commponents/Image";
import git from "../assets/Vector.png";
import link from "../assets/linkedin.png";
import x from "../assets/twitter.png";
import mail from "../assets/mail.png";
import big from "../assets/Code Editor.png"

const Banner = () => {
  return (
    <div className={"py-27.5 bg-[#0A0F1C] mt-10"}>
      <Container>
        <Flex className={"justify-between items-center"}>
          <div className={"w-1/2"}>
            <h1
              className={"flex items-center font-bold gap-x-3 text-green-500"}
            >
              <GoDotFill className={"bg-green-100 rounded-full "} />{" "}
              <span>Available for freelance & full-time roles</span>
            </h1>
            <h1 className={"text-[#F1F5F9] text-[63px] w-145"}>
              Hi, I'm Rakibul. <br />I build full-stack{" "}
              <span className={"text-[#22C55E]"}>MERN</span> web apps.
            </h1>
            <p className={"text-[#94A3B8] font-normal text-lg"}>
              Full-Stack Developer crafting fast, scalable and beautiful
              products with MongoDB, Express.js, React & Node.js — from
              pixel-perfect UI to secure REST/GraphQL APIs and cloud deployment.
            </p>

            <div className={"mt-4"}>
              <Flex className={"gap-x-5"}>
                <Button
                  className={"hover:bg-[#22C55E] text-white "}
                  btn={"View My Work"}
                />
                <Button
                  className={"hover:bg-[#22C55E] text-white "}
                  btn={"Let's Talk"}
                />
              </Flex>
              <div className={"mt-5"}>
                <Flex className={"gap-x-6 items-center"}>
                  <h3 className={"text-[#94A3B8] text-sm font-normal"}>
                    Find me on
                  </h3>
                  <Image
                    className={"bg-[#1A2235] p-5 w-14 rounded h-15"}
                    ImgSrc={git}
                  />
                  <Image
                    className={"bg-[#1A2235] p-5 w-14 rounded h-15"}
                    ImgSrc={link}
                  />
                  <Image
                    className={"bg-[#1A2235] p-5 w-14 rounded h-15"}
                    ImgSrc={x}
                  />
                  <Image
                    className={"bg-[#1A2235] p-5 w-14 rounded h-15"}
                    ImgSrc={mail}
                  />
                </Flex>
              </div>
            </div>
          </div>
          <div className={"w-1/2"}>
           <div className={"w-full h-100   relative"}>
                            <Image className={"h-full absolute right-0"} ImgSrc={big}/>
                            
<div className={"space-x-2  absolute right-0 bottom-0  "}>
    <Button btn={"99 Lighthouse"} /> <Button btn={"40+ apps shipped"} />

</div>
                            
            </div>
          </div>
        </Flex>
      </Container>
    </div>
  );
};

export default Banner;
