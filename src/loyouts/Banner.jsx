import Button from "../commponents/Button";
import Container from "../commponents/Container";
import Flex from "../commponents/Flex";
import Image from "../commponents/Image";
import git from "../assets/Vector.png";
import link from "../assets/linkedin.png";
import x from "../assets/twitter.png";
import mail from "../assets/mail.png";
import big from "../assets/Code Editor.png";

const Banner = () => {
  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `/#${sectionId}`);
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-12 pb-12 sm:pt-16 sm:pb-16 lg:pt-20 lg:pb-20 bg-[#0A0F1C] scroll-mt-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#22C55E]/10 blur-[120px]"
      />

      <Container className="relative z-10">
        <Flex className="flex-col lg:flex-row justify-between items-center gap-12 lg:gap-12">
          <div className="w-full lg:w-[52%]">
            <p className="inline-flex items-center gap-2.5 font-medium text-[#22C55E] text-xs sm:text-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E] ring-4 ring-[#22C55E]/20 shrink-0" />
              <span>Available for freelance & full-time roles</span>
            </p>

            <h1 className="text-[#F1F5F9] text-4xl sm:text-5xl lg:text-[52px] xl:text-[60px] w-full max-w-[560px] font-bold leading-[1.12] tracking-tight mt-5 mb-5">
              Hi, I'm Rakibul. <br />I build full-stack{" "}
              <span className="text-[#22C55E]">MERN</span> web apps.
            </h1>

            <p className="text-[#94A3B8] font-normal text-sm sm:text-base lg:text-[17px] leading-relaxed max-w-[530px]">
              Full-Stack Developer crafting fast, scalable and beautiful
              products with MongoDB, Express.js, React & Node.js — from
              pixel-perfect UI to secure REST/GraphQL APIs and cloud deployment.
            </p>

            <div className="mt-8">
              <Flex className="flex-wrap items-center gap-3.5 sm:gap-4">
                <Button
                  className="!bg-[#22C55E] !border-[#22C55E] !text-[#05130A] font-semibold hover:!bg-[#16A34A] hover:!border-[#16A34A]"
                  btn="View My Work"
                  onClick={() => scrollToSection("work")}
                />
                <Button
                  className="hover:border-[#22C55E] hover:text-[#22C55E]"
                  btn="Let's Talk"
                  onClick={() => scrollToSection("contact")}
                />
              </Flex>

              <div className="mt-8">
                <Flex className="flex-wrap gap-3.5 sm:gap-5 items-center">
                  <h3 className="text-[#94A3B8] text-xs sm:text-sm font-normal">
                    Find me on
                  </h3>
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <Image
                      className="bg-[#111827] border border-[#1E293B] p-2.5 w-10 h-10 sm:w-11 sm:h-11 rounded-lg object-contain hover:border-[#22C55E]/60 hover:bg-[#1A2235] transition-colors cursor-pointer"
                      ImgSrc={git}
                      ImgAlt="GitHub"
                    />
                    <Image
                      className="bg-[#111827] border border-[#1E293B] p-2.5 w-10 h-10 sm:w-11 sm:h-11 rounded-lg object-contain hover:border-[#22C55E]/60 hover:bg-[#1A2235] transition-colors cursor-pointer"
                      ImgSrc={link}
                      ImgAlt="LinkedIn"
                    />
                    <Image
                      className="bg-[#111827] border border-[#1E293B] p-2.5 w-10 h-10 sm:w-11 sm:h-11 rounded-lg object-contain hover:border-[#22C55E]/60 hover:bg-[#1A2235] transition-colors cursor-pointer"
                      ImgSrc={x}
                      ImgAlt="Twitter"
                    />
                    <Image
                      className="bg-[#111827] border border-[#1E293B] p-2.5 w-10 h-10 sm:w-11 sm:h-11 rounded-lg object-contain hover:border-[#22C55E]/60 hover:bg-[#1A2235] transition-colors cursor-pointer"
                      ImgSrc={mail}
                      ImgAlt="Email"
                    />
                  </div>
                </Flex>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-[48%]">
            <div className="w-full max-w-[540px] mx-auto lg:ml-auto lg:mr-0 relative">
              <Image
                className="w-full h-auto object-contain rounded-xl border border-[#1E293B]/60 shadow-[0_20px_50px_rgba(34,197,94,0.08)]"
                ImgSrc={big}
                ImgAlt="Code Editor Preview"
              />

              <div className="flex flex-wrap justify-center sm:justify-end gap-2.5 mt-4 sm:mt-0 sm:absolute sm:right-3 sm:bottom-3">
                <Button
                  btn="99 Lighthouse"
                  className="!text-xs sm:!text-[13px] !py-2 !px-3.5 !bg-[#111827]/95 !border-[#1E293B] shadow-lg backdrop-blur-sm"
                />
                <Button
                  btn="40+ apps shipped"
                  className="!text-xs sm:!text-[13px] !py-2 !px-3.5 !bg-[#111827]/95 !border-[#1E293B] shadow-lg backdrop-blur-sm"
                />
              </div>
            </div>
          </div>
        </Flex>
      </Container>
    </section>
  );
};

export default Banner;
