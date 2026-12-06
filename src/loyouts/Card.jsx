import Cards from "../commponents/Cards"
import Container from "../commponents/Container"
import Flex from "../commponents/Flex"


const Card = () => {
  return (
    <div className={"bg-[#0A0F1C]  py-4"}>
        <Container>
            <Flex className={"justify-between"}>
         
           <Cards paragrap={"Years of experience"} text={"3"} />
           <Cards paragrap={"Projects delivered"} text={"40"} />
           <Cards paragrap={"Happy clients"} text={"25"} />
           <Cards paragrap={"Technologies mastered"} text={"15"} />
            </Flex>
        </Container>
    </div>
  )
}

export default Card