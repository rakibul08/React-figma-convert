import Common from "../commponents/Common"
import Container from "../commponents/Container"
import Flex from "../commponents/Flex"
import { Heading } from "../commponents/Heading"


const Work = () => {
  return (
    <div className={"py-35 bg-[#0A0F1C]"}>
        <Container>
         <div className="">
            <p className={"text-green-500 text-sm font-medium"}>// featured work</p>
            <Heading text={"Selected projects"}/>
            <p className={"text-[#94A3B8] text-lg font-bold"}>Real-world MERN applications — designed, built and deployed end to end.</p>
         </div>
             <div className={"mt-7"}>

   <Flex className={"flex-wrap gap-4 "}>

                     <Common summry={"Full-featured online store with product search & filters, cart, Stripe checkout, order tracking and a powerful admin dashboard for inventory & analytics."} name={"ShopNest — E-commerce Platform"} React={"React"} redux={"Redux"} node={"Node.js"} mongo={"MongoDB"} />   
                 <Common name={"DevConnect — Developer Network"} summry={"Social platform for developers with profiles, posts, comments, likes, follow system and real-time notifications powered by WebSockets."} React={"Next.js"} redux={"Express.js"} node={"Socket.io"} mongo={"MongoDB"}/>   
                 <Common name={"TaskFlow — Project Management SaaS"} summry={"Kanban boards with drag & drop, team workspaces, role-based access, JWT auth and email invites. Built for speed with optimistic UI updates."} React={"React"} redux={"Typescript"} node={"Node.js"} mongo={"JWT"}/>   
                 <Common name={"ChatWave — Real-time Chat App"} summry={"1:1 and group messaging with typing indicators, online presence, media sharing via Cloudinary and Redis-backed message queues."} React={"React"} redux={"Socket.io"}  node={"Redis"} mongo={"Express"} ImgSrc={"primg"}/>  
                </Flex>

             </div>
        </Container>
    </div>
  )
}

export default Work