import Container from "../commponents/Container"
import Flex from "../commponents/Flex"
import { Heading } from "../commponents/Heading"


function Skills() {
  return (
    <div className={"py-35 bg-[#0A0F1C]"}>
     <Container>
      <div className="">
        <p className={"text-green-500 text-sm font-medium"}>// tech stack</p>
        <Heading text={"Tools I use to ship"}/>
        <p className={"text-[#94A3B8] text-lg font-normal"}>
          A modern JavaScript stack, end to end — from the database to the browser.
        </p>
      </div>
      <Flex className={"flex-wrap gap-13 mt-5"}>
        <div className={"w-[48%] border bg-[#111827] p-8"}>
                 <Flex className={"gap-5 items-center"}>
                   <a className={" bg-black text-lg  text-white p-2 rounded-full "}>M</a>
                  <h2 className={"text-2xl text-[#F1F5F9]  font-bold"}>Frontend</h2>
                 </Flex>

                  <div className="mt-10 gap-4 flex flex-wrap">
                     <a className={" text-lg bg-[#243049] rounded-full text-white p-3 "}>React</a>
                     <a className={" text-lg bg-[#243049] rounded-full text-white p-3 "}>Next.js</a>
                     <a className={" text-lg bg-[#243049] rounded-full text-white p-3 "}>TypeScript</a>
                     <a className={" text-lg bg-[#243049]  rounded-full text-white p-3 "}>Redux Toolkit</a>
                     <a className={" text-lg bg-[#243049]  rounded-full text-white p-3 "}>Tailwind CSS</a>
                     <a className={" text-lg bg-[#243049]  rounded-full text-white p-3 "}>Framer Motion</a>
                  </div>
        </div>
        <div className={"w-[48%] border bg-[#111827] p-8"}>
                 <Flex className={"gap-5 items-center"}>
                   <a className={" bg-black text-lg  text-white p-2 rounded-full "}>M</a>
                  <h2 className={"text-2xl text-[#F1F5F9]  font-bold"}>Frontend</h2>
                 </Flex>

                  <div className="mt-10 gap-4 flex flex-wrap">
                     <a className={" text-lg bg-[#243049] rounded-full text-white p-3 "}>React</a>
                     <a className={" text-lg bg-[#243049] rounded-full text-white p-3 "}>Next.js</a>
                     <a className={" text-lg bg-[#243049] rounded-full text-white p-3 "}>TypeScript</a>
                     <a className={" text-lg bg-[#243049]  rounded-full text-white p-3 "}>Redux Toolkit</a>
                     <a className={" text-lg bg-[#243049]  rounded-full text-white p-3 "}>Tailwind CSS</a>
                     <a className={" text-lg bg-[#243049]  rounded-full text-white p-3 "}>Framer Motion</a>
                  </div>
        </div>
        <div className={"w-[48%] border bg-[#111827] p-8"}>
                 <Flex className={"gap-5 items-center"}>
                   <a className={" bg-black text-lg  text-white p-2 rounded-full "}>M</a>
                  <h2 className={"text-2xl text-[#F1F5F9]  font-bold"}>Frontend</h2>
                 </Flex>

                  <div className="mt-10 gap-4 flex flex-wrap">
                     <a className={" text-lg bg-[#243049] rounded-full text-white p-3 "}>React</a>
                     <a className={" text-lg bg-[#243049] rounded-full text-white p-3 "}>Next.js</a>
                     <a className={" text-lg bg-[#243049] rounded-full text-white p-3 "}>TypeScript</a>
                     <a className={" text-lg bg-[#243049]  rounded-full text-white p-3 "}>Redux Toolkit</a>
                     <a className={" text-lg bg-[#243049]  rounded-full text-white p-3 "}>Tailwind CSS</a>
                     <a className={" text-lg bg-[#243049]  rounded-full text-white p-3 "}>Framer Motion</a>
                  </div>
        </div>
        <div className={"w-[48%] border bg-[#111827] p-8"}>
                 <Flex className={"gap-5 items-center"}>
                   <a className={" bg-black text-lg  text-white p-2 rounded-full "}>M</a>
                  <h2 className={"text-2xl text-[#F1F5F9]  font-bold"}>Frontend</h2>
                 </Flex>

                  <div className="mt-10 gap-4 flex flex-wrap">
                     <a className={" text-lg bg-[#243049] rounded-full text-white p-3 "}>React</a>
                     <a className={" text-lg bg-[#243049] rounded-full text-white p-3 "}>Next.js</a>
                     <a className={" text-lg bg-[#243049] rounded-full text-white p-3 "}>TypeScript</a>
                     <a className={" text-lg bg-[#243049]  rounded-full text-white p-3 "}>Redux Toolkit</a>
                     <a className={" text-lg bg-[#243049]  rounded-full text-white p-3 "}>Tailwind CSS</a>
                     <a className={" text-lg bg-[#243049]  rounded-full text-white p-3 "}>Framer Motion</a>
                  </div>
        </div>
           
      </Flex>
     </Container>
      </div>
  )
}

export default Skills