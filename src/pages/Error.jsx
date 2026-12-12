

import { useNavigate } from "react-router-dom"
import Button from "../commponents/Button"
import Container from "../commponents/Container"

const Error = () => {
  const navigate = useNavigate()

  return (
    <section className="min-h-[70vh] bg-[#0A0F1C] flex items-center justify-center py-20 text-center">
      <Container>
        <p className="text-[#22C55E] text-sm font-mono font-medium">// 404</p>
        <h1 className="text-3xl sm:text-5xl text-[#F1F5F9] font-bold tracking-tight my-4">
          Page not found
        </h1>
        <p className="text-[#94A3B8] text-sm sm:text-base mb-7">
          The page you are looking for does not exist.
        </p>
        <Button
          btn="Back to Home"
          onClick={() => navigate("/")}
          className="!bg-[#22C55E] !border-[#22C55E] !text-[#05130A] font-semibold hover:!bg-[#16A34A] hover:!border-[#16A34A]"
        />
      </Container>
    </section>
  )
}

export default Error