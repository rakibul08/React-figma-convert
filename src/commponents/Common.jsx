


const Common = ({name,summry,React,redux,node,mongo,}) => {
  return (
    <div className={" bg-linear-to-r from-[#21C45E] to-[#0F756E] w-[48%] "}>
       
       <img className={"w-full pl-10 pt-10 pr-10"} src="/src/assets/Browser Mock (1).png" alt="" />
       <div className={"w-full bg-black  py-4"}>
        <div className={"flex justify-between px-4"}>
          <h2 className={"text-[#F1F5F9] text-2xl font-bold"}>{name}</h2>
          
          <ul className={"flex gap-2 items-center"}>
            <li className={"text-xs text-green-500"}>Live ↗</li>
            <li className={"text-xs text-gray-50 font-semibold"}>GitHub ↗</li>
          </ul>
        </div>
         <p className={"text-[#94A3B8] text-base font-normal p-4"}>{summry}</p>

         <div className=" flex gap-4 p-4">

               <a className={" text-lg bg-[#243049] rounded-full text-white p-3 "}>{React}</a>          
               <a className={" text-lg bg-[#243049] rounded-full text-white p-3 "}>{redux}</a>          
               <a className={" text-lg bg-[#243049] rounded-full text-white p-3 "}>{node}</a>          
               <a className={" text-lg bg-[#243049] rounded-full text-white p-3 "}>{mongo}</a>          
         </div>
       </div>
      
    </div>
  )
}

export default Common