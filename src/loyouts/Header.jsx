import { useEffect, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { Menu, X } from "lucide-react"
import Container from "../commponents/Container"
import Flex from "../commponents/Flex"
import logu from "../assets/Logo.png"
import Image from "../commponents/Image"
import Button from "../commponents/Button"

const NAV_ITEMS = [
  { label: "Home", sectionId: "home" },
  { label: "About", sectionId: "about" },
  { label: "Skills", sectionId: "skills" },
  { label: "Project", sectionId: "work" },
  { label: "Experience", sectionId: "experience" },
  { label: "Contact", sectionId: "contact" },
]

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    if (location.pathname !== "/") return

    const handleScroll = () => {
      const scrollPos = window.scrollY + 140
      let current = "home"

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.sectionId)
        if (el && el.offsetTop <= scrollPos) {
          current = item.sectionId
        }
      }
      setActiveSection(current)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [location.pathname])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsMenuOpen(false)
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  const handleNavClick = (e, sectionId) => {
    e.preventDefault()
    setIsMenuOpen(false)

    if (location.pathname === "/") {
      const el = document.getElementById(sectionId)
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" })
        setActiveSection(sectionId)
        window.history.replaceState(null, "", sectionId === "home" ? "/" : `/#${sectionId}`)
      }
    } else {
      navigate("/", { state: { scrollTo: sectionId } })
    }
  }

  return (
    <header className="sticky top-0 left-0 w-full z-50 bg-[#0A0F1C]/95 backdrop-blur-md border-b border-[#1E293B]">
      <Container>
        <Flex className="justify-between items-center py-4 lg:py-5">
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "home")}
            className="shrink-0 focus:outline-none"
            aria-label="Go to home section"
          >
            <Image className="h-7 sm:h-8 w-auto" ImgSrc={logu} ImgAlt="Rakibul Logo" />
          </a>

          <nav className="hidden lg:block" aria-label="Primary Navigation">
            <ul className="flex items-center gap-x-7 xl:gap-x-9 font-medium text-[#94A3B8] text-sm xl:text-[15px]">
              {NAV_ITEMS.map((item) => {
                const isActive = location.pathname === "/" && activeSection === item.sectionId
                return (
                  <li key={item.sectionId}>
                    <a
                      href={`#${item.sectionId}`}
                      onClick={(e) => handleNavClick(e, item.sectionId)}
                      className={`transition-colors duration-200 hover:text-[#F1F5F9] ${
                        isActive ? "text-[#F1F5F9] font-semibold" : ""
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="hidden lg:block shrink-0">
            <Button
              btn={"Download"}
              onClick={(e) => handleNavClick(e, "about")}
              className="hover:bg-[#22C55E] hover:border-[#22C55E] hover:text-[#05130A]"
            />
          </div>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg text-[#F1F5F9] bg-[#111827] border border-[#1E293B] hover:border-[#22C55E] transition-colors cursor-pointer"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-menu"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </Flex>
      </Container>

      {isMenuOpen && (
        <nav
          id="mobile-nav-menu"
          className="lg:hidden bg-[#0A0F1C] border-t border-[#1E293B]"
          aria-label="Mobile Navigation"
        >
          <Container>
            <ul className="flex flex-col py-4 space-y-1 font-medium text-[#94A3B8] text-sm sm:text-base">
              {NAV_ITEMS.map((item) => {
                const isActive = location.pathname === "/" && activeSection === item.sectionId
                return (
                  <li key={item.sectionId}>
                    <a
                      href={`#${item.sectionId}`}
                      onClick={(e) => handleNavClick(e, item.sectionId)}
                      className={`block py-2.5 px-3 rounded-lg transition-colors duration-200 hover:text-[#F1F5F9] hover:bg-[#111827] ${
                        isActive ? "text-[#F1F5F9] bg-[#111827] font-semibold" : ""
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                )
              })}
              <li className="pt-3">
                <Button
                  btn={"Download"}
                  onClick={(e) => handleNavClick(e, "about")}
                  className="w-full hover:bg-[#22C55E] hover:border-[#22C55E] hover:text-[#05130A]"
                />
              </li>
            </ul>
          </Container>
        </nav>
      )}
    </header>
  )
}

export default Header