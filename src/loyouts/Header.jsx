import Container from "../commponents/Container"
import Flex from "../commponents/Flex"
import logu from  "../assets/logo.png"
import Image from "../commponents/Image"
import Button from "../commponents/Button"
import { Link,  } from "react-router-dom"
const Header = () => {
  return (
   <div className="py-8.75 bg-[#0A0F1C] border-b border-[#94A3B8] fixed top-0 left-0 w-full z-10"> 

  
<Container>
    <Flex className={`justify-between items-center`}>
        <div className=""> 
           <Image ImgSrc={logu} />
        </div>
        <div className=""> 
                       <ul className="flex gap-x-7 font-semibold text-[#94A3B8] text-base">
                        <li className="hover:text-white hover:transition hover:duration-300"><Link to={"/"}>Home</Link></li>
                        <li className="hover:text-white hover:transition hover:duration-300"><Link to={"/about"}>About</Link></li>
                        <li className="hover:text-white hover:transition hover:duration-300"><Link to={"/skills"}>Skills</Link></li>
                        <li className="hover:text-white hover:transition hover:duration-300"><Link to={"/work"}>Project</Link></li>
                        <li className="hover:text-white hover:transition hover:duration-300">Experience</li>
                        <li className="hover:text-white hover:transition hover:duration-300">Contact</li>
                       </ul>
        </div>
        <div className="">

<Button  btn={"Download"}/>

         </div>
    </Flex>

   
</Container>
   </div>
  )
}

export default Header