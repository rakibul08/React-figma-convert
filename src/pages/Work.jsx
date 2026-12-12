import Common from "../commponents/Common"
import Container from "../commponents/Container"
import { Heading } from "../commponents/Heading"
import mock1 from "../assets/Browser Mock (1).png"
import mock2 from "../assets/Browser Mock (2).png"
import mock3 from "../assets/Browser Mock (3).png"
import mock4 from "../assets/Browser Mock (4).png"

const Work = () => {
  return (
    <section id="work" className="py-16 sm:py-20 lg:py-24 bg-[#0A0F1C] scroll-mt-24">
      <Container>
        <div>
          <p className="text-[#22C55E] text-sm font-mono font-medium">// featured work</p>
          <Heading text={"Selected projects"} />
          <p className="text-[#94A3B8] text-sm sm:text-base font-normal max-w-xl">
            Real-world MERN applications — designed, built and deployed end to end.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
          <Common
            ImgSrc={mock1}
            gradientClass="from-[#22C55E] to-[#0F766E]"
            summry={"Full-featured online store with product search & filters, cart, Stripe checkout, order tracking and a powerful admin dashboard for inventory & analytics."}
            name={"ShopNest — E-commerce Platform"}
            React={"React"}
            redux={"Redux"}
            node={"Node.js"}
            mongo={"MongoDB"}
          />
          <Common
            ImgSrc={mock2}
            gradientClass="from-[#38BDF8] to-[#6366F1]"
            name={"DevConnect — Developer Network"}
            summry={"Social platform for developers with profiles, posts, comments, likes, follow system and real-time notifications powered by WebSockets."}
            React={"Next.js"}
            redux={"Express.js"}
            node={"Socket.io"}
            mongo={"MongoDB"}
          />
          <Common
            ImgSrc={mock3}
            gradientClass="from-[#A855F7] to-[#EC4899]"
            name={"TaskFlow — Project Management SaaS"}
            summry={"Kanban boards with drag & drop, team workspaces, role-based access, JWT auth and email invites. Built for speed with optimistic UI updates."}
            React={"React"}
            redux={"Typescript"}
            node={"Node.js"}
            mongo={"JWT"}
          />
          <Common
            ImgSrc={mock4}
            gradientClass="from-[#F59E0B] to-[#EF4444]"
            name={"ChatWave — Real-time Chat App"}
            summry={"1:1 and group messaging with typing indicators, online presence, media sharing via Cloudinary and Redis-backed message queues."}
            React={"React"}
            redux={"Socket.io"}
            node={"Redis"}
            mongo={"Express"}
          />
        </div>
      </Container>
    </section>
  )
}

export default Work