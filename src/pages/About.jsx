import Container from "../commponents/Container"
import Flex from "../commponents/Flex"
import Image from "../commponents/Image"
import aboutpng from "../assets/Photo.png"
import { Heading } from "../commponents/Heading"
import Aboutp from "../commponents/Aboutp"
import Button from "../commponents/Button"


const About = () => {
  return (
 <>
 
 <div className=" bg-[#0A0F1C] py-35">

<Container>
  <Flex className={" gap-10"}>
      
    <div className={"w-[40%]"}>
    
     <Image className={"w-full"} ImgSrc={aboutpng}/>

    </div>
    <div className={"w-[60%]"}>
      <p className={"text-green-500"}>// about me</p>
   <Heading className={"text-[60px]"} text={"Turning ideas into production-ready products"} />
     
     <p className={"text-[#94A3B8] text-base font-normal my-10"}>I'm a full-stack JavaScript developer who loves building end-to-end web applications. From designing MongoDB schemas and secure Express APIs to crafting responsive React interfaces, I own the whole journey — and I care deeply about performance, accessibility and clean, maintainable code.</p>
     
         <Aboutp ptag={"Building scalable REST & GraphQL APIs with Node.js + Express"}/>
         <Aboutp ptag={"Pixel-perfect, responsive UIs with React, Next.js & Tailwind"}/>
         <Aboutp ptag={"JWT / OAuth authentication, role-based access & security best practices"}/>
         <Aboutp ptag={"CI/CD, Docker and cloud deployment on AWS & Vercel"}/>
         <Button className={"hover:bg-green-500"} btn={"Download Resume"}/>

    </div>
  </Flex>
</Container>

 </div>
 
 </>
  )
}

export default About