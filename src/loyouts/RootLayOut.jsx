import { Outlet } from "react-router-dom"
import Footters from "./Footters"
import Header from "./Header"

const RootLayOut = () => {
  return (
    <>
  <Header/>
  <Outlet/>
  <Footters/>
    </>
  )
}

export default RootLayOut