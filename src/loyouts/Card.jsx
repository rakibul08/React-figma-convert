import Cards from "../commponents/Cards"
import Container from "../commponents/Container"
import CountUpModule from 'react-countup';

const Card = () => {
  const CountUp = CountUpModule?.default || CountUpModule;
  return (
    <section className="bg-[#0A0F1C] pt-4 pb-16 sm:pt-6 sm:pb-20 lg:pb-24">
      <Container>
        <div className="grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          <Cards paragrap={"Years of experience"} text={<CountUp end={3} />} />
          <Cards paragrap={"Projects delivered"} text={<CountUp end={40} />} />
          <Cards paragrap={"Happy clients"} text={<CountUp end={23}/>} />
          <Cards paragrap={"Technologies mastered"} text={<CountUp end={15}/>} />
        </div>
      </Container>
    </section>
  )
}

export default Card