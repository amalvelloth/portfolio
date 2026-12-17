import React, { useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import LineWrapper from "../components/LineWrapper";
import nikeAdidas from "../assets/images/nikeAdidas.jpg";
import midnightMagic from "../assets/images/midnightMagic.jpg";
import zenitsu from "../assets/images/zenitsu.jpg";
import urcristiano from "../assets/images/RonaldoSite.jpg";
import appleVisionPro from "../assets/images/appleVisionPro.jpg";
import bmwm from "../assets/images/bmwm.jpg";
import kanbanBoard from "../assets/images/kanban_board.jpg";
import loanitol from "../assets/images/Loanitol.jpg";
import tekhive from "../assets/images/tekhive.jpg";
import xpend from "../assets/images/xpend.png";

import space from '../assets/spacetravel.mp4';

gsap.registerPlugin(ScrollTrigger);

function Project() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".photo:not(:first-child)", { opacity: 0, scale: 0.5 });

      const animation = gsap.to(".photo:not(:first-child)", {
        opacity: 1,
        scale: 1,
        duration: 1,
        stagger: 0.5,
      });

      ScrollTrigger.matchMedia({
        "(min-width: 768px)": function () {
          ScrollTrigger.create({
            trigger: ".gallery",
            start: "top top",
            end: "bottom bottom",
            pin: ".leftblock",
            animation: animation,
            scrub: true,
          });
        },
      });
    });

    const hand = document.querySelector(".hand");
    const detailsElements = document.querySelectorAll(".details");

    detailsElements.forEach((details) => {
      details.addEventListener("mouseenter", () => {
        gsap.to(hand, 1, {
          scale: 1,
          opacity: 1,
          top: "15px",
          left: "20px",
          rotate: 0,
          ease: Elastic.easeOut.config(1, 0.3),
        });
      });

      details.addEventListener("mousemove", (e) => {
        gsap.to(hand, 1, {
          x: e.clientX,
          y: e.clientY,
        });
      });

      details.addEventListener("mouseleave", () => {
        gsap.to(hand, 0.2, {
          scale: 0,
          opacity: 0,
          top: "10px",
          left: "40px",
          rotate: 0,
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <React.Fragment>
      <LineWrapper />
      <div className="relative overflow-hidden min-h-screen">
        {/* Background video */}
        {/* <video
          className="absolute top-0 left-0 w-full h-full object-cover"
          src={space}
          autoPlay
          loop
          muted
          playsInline
        /> */}
        {/* Side Borders */}
        <div className="fixed lg:block hidden left-[1.4rem] top-[1.4rem] h-screen w-[1px] bg-[#474747] z-20"></div>
        <div className="fixed lg:block hidden right-[1.4rem] top-[1.4rem] bottom-[2rem] h-[100%] w-[1px] bg-[#474747] z-20"></div>
        {/* Overlay content */}
        <div className="gallery flex max-md:flex-col min-h-screen relative z-10">
          {/* Left image block */}
          <div className="leftblock w-[30%] h-[100vh] max-md:h-full max-md:w-full max-md:items-start flex flex-col items-center justify-center text-white">
            <div className="title p-2 pt-6 md:pt-none">
              <h1 className="text-3xl font-bold">Projects</h1>
              <h1 className="text-2xl pt-2   font-thin">Building end-to-end digital products <br /> with clean code and thoughtful design</h1>
            </div>
          </div>

          {/* Right text block */}
          <div className="rightblock w-2/3 max-md:w-full flex flex-col justify-center ml-auto">
            <div className="hand flex justify-center p-1 pb-2">
              <h2 className="text-sm flex font-thin font-gridular items-center text-black">
                Live site &#8599;
              </h2>
            </div>
            <a href="https://xpend.vercel.app/" target="_blank" rel="noopener noreferrer">
              <div className="details h-screen max-md:h-full max-md:py-10 text-white text-3xl font-bold">
                <div className="box w-3/4 max-md:w-full max-md:px-2">
                  <img className="w-full" draggable="false" src={xpend} alt="Xpend Expense Tracker" />
                  <h2 className="text-2xl font-rmneue mt-3 font-thin flex items-center justify-between">Xpend <span className="font-pptelegraf text-[12px] text-[#6A6A6A]">Full-Stack Web App (Ongoing)</span></h2>
                  <p className="text-sm font-thin font-pptelegraf text-[#FFFFFF75]">An ongoing full-stack expense tracking application designed to manage personal finances, track spending, and visualize budgets.</p>
                  <div className="flex flex-wrap mt-2 gap-2 sm:gap-4">
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">REACT</span>
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">JAVASCRIPT</span>
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">TAILWIND CSS</span>
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">NODE JS</span>
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">EXPRESS JS</span>
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">MONGODB</span>
                  </div>
                </div>
              </div>
            </a>
            <a href="https://kanbanflowx.vercel.app/login" target="_blank" rel="noopener noreferrer">
              <div className="details h-screen max-md:h-full max-md:py-10 text-white text-3xl font-bold">
                <div className="box w-3/4 max-md:w-full max-md:px-2">
                  <img className="w-full" draggable="false" src={kanbanBoard} alt="kanban board login" />
                  <h2 className="text-2xl font-rmneue mt-3 font-thin flex items-center justify-between">Kanban board <span className="font-pptelegraf text-[12px] text-[#6A6A6A]">Full-Stack Web App</span></h2>
                  <p className="text-sm font-thin font-pptelegraf text-[#FFFFFF75]">A dynamic full-stack productivity application designed to streamline workflows through intuitive task and project management.</p>
                  <div className="flex flex-wrap mt-2 gap-2 sm:gap-4">
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">REACT</span>
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">JAVASCRIPT</span>
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">TAILWIND CSS</span>
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">GSAP</span>
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">MONGODB</span>
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">NODE JS</span>
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">EXPRESS JS</span>
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">REST API</span>
                  </div>
                </div>
              </div>
            </a>
            <a href="https://loanitol.com/" target="_blank" rel="noopener noreferrer">
              <div className="details h-screen max-md:h-full max-md:py-10 text-white text-3xl font-bold max-md:mb-3">
                <div className="box w-3/4 max-md:w-full max-md:px-2">
                  <img className="w-full" draggable="false" src={loanitol} alt="Loanitol Project" />
                  <h2 className="text-2xl font-rmneue mt-3 font-thin flex items-center justify-between">Loanitol <span className="font-pptelegraf text-[12px] text-[#6A6A6A]">Fintech Web App</span></h2>
                  <p className="text-sm font-thin font-pptelegraf text-[#FFFFFF75]">A comprehensive financial platform designed to streamline loan management, calculations, and modern digital lending solutions.</p>
                  <div className="flex flex-wrap mt-2 gap-2 sm:gap-4">
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">HTML</span>
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">JAVASCRIPT</span>
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">BOOTSTRAP</span>
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">PHP</span>
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">LARAVEL</span>
                  </div>
                </div>
              </div>
            </a>
            <a href="https://tekhive123.vercel.app/" target="_blank" rel="noopener noreferrer">
              <div className="details h-screen max-md:h-full max-md:py-10 text-white text-3xl font-bold max-md:mb-3">
                <div className="box w-3/4 max-md:w-full max-md:px-2">
                  <img className="w-full" draggable="false" src={tekhive} alt="TekHive Website Design" />
                  <h2 className="text-2xl font-rmneue mt-3 font-thin flex items-center justify-between">Tekhive <span className="font-pptelegraf text-[12px] text-[#6A6A6A]">Web Design & Development</span></h2>
                  <p className="text-sm font-thin font-pptelegraf text-[#FFFFFF75]">Modern corporate and technology solutions website design focused on high performance, clean aesthetics, and seamless user experiences.</p>
                  <div className="flex flex-wrap mt-2 gap-2 sm:gap-4">
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">HTML</span>
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">JAVASCRIPT</span>
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">TAILWIND CSS</span>
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">GSAP</span>
                  </div>
                </div>
              </div>
            </a>
            <a href="https://nike-adidas.netlify.app/" target="_blank" rel="noopener noreferrer">
              <div className="details h-screen max-md:h-full max-md:py-10 text-white text-3xl font-bold max-md:mb-3">
                <div className="box w-3/4 max-md:w-full max-md:px-2">
                  <img className="w-full" draggable="false" src={nikeAdidas} alt="Nike Adidas Project" />
                  <h2 className="text-2xl font-rmneue mt-3 font-thin flex items-center justify-between">Nike x Adidas <span className="font-pptelegraf text-[12px] text-[#6A6A6A]">E-Commerce Concept • WIP</span></h2>
                  <p className="text-sm font-thin font-pptelegraf text-[#FFFFFF75]">An elegant Nike x Adidas eCommerce concept site showcasing modern sportswear collections with a sleek, user-friendly design</p>
                  <div className="flex flex-wrap mt-2 gap-2 sm:gap-4">
                    <span className="text-sm font-thin max-sm:text-[10px]  font-pptelegraf text-white border border-[#474747] py-1 px-2 rounded-lg">JAVASCRIPT</span>
                    <span className="text-sm font-thin max-sm:text-[10px]  font-pptelegraf text-white border border-[#474747] py-1 px-2 rounded-lg">TAILWIND CSS</span>
                    <span className="text-sm font-thin max-sm:text-[10px]  font-pptelegraf text-white border border-[#474747] py-1 px-2 rounded-lg">FRAMER MOTION</span>
                    <span className="text-sm font-thin max-sm:text-[10px]  font-pptelegraf text-white border border-[#474747] py-1 px-2 rounded-lg">REACT</span>
                  </div>
                </div>
              </div>
            </a>
            <a href="https://midnightmagic.netlify.app/" target="_blank" rel="noopener noreferrer">
              <div className="details h-screen max-md:h-full max-md:py-10 text-white text-3xl font-bold max-md:mb-3">
                <div className="box w-3/4 max-md:w-full max-md:px-2">
                  <img className="w-full" draggable="false" src={midnightMagic} alt="Midnight Magic Project" />
                  <h2 className="text-2xl font-rmneue mt-3 font-thin flex items-center justify-between">Event Management <span className="font-pptelegraf text-[12px] text-[#6A6A6A]">Freelance Demo Work</span></h2>
                  <p className="text-sm font-thin font-pptelegraf text-[#FFFFFF75]">Freelance landing page project designed to captivate users with a sleek, mysterious aesthetic and engaging experience</p>
                  <div className="flex flex-wrap mt-2 gap-2 sm:gap-4">
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">JAVASCRIPT</span>
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">REACT</span>
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">TAILWIND CSS</span>
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">BOOTSTRAP</span>
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">AOS</span>
                  </div>
                </div>
              </div>
            </a>
            <a href="https://bmw-m.netlify.app/" target="_blank" rel="noopener noreferrer">
              <div className="details h-screen max-md:h-full max-md:py-10 text-white text-3xl font-bold">
                <div className="box w-3/4 max-md:w-full max-md:px-2">
                  <img className="w-full" draggable="false" src={bmwm} alt="Bmw M Project" />
                  <h2 className="text-2xl font-rmneue mt-3 font-thin flex items-center justify-between">BMW M  <span className="font-pptelegraf text-[12px] text-[#6A6A6A]">Landing Page</span></h2>
                  <p className="text-sm font-thin font-pptelegraf text-[#FFFFFF75]">Fan-made BMW M landing page. Inspired by the BMW M series,</p>
                  <div className="flex flex-wrap mt-2 gap-2 sm:gap-4">
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">HTML</span>
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">CSS</span>
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">BOOTSTRAP</span>
                  </div>
                </div>
              </div>
            </a>
            
            <a href="https://zenitsu-parallax.netlify.app/" target="_blank" rel="noopener noreferrer">
              <div className="details h-screen max-md:h-full max-md:py-10 text-white text-3xl font-bold max-md:mb-3">
                <div className="box w-3/4 max-md:w-full max-md:px-2">
                  <img className="w-full" draggable="false" src={zenitsu} alt="Zenitsu Parallax Project" />
                  <h2 className="text-2xl font-rmneue mt-3 font-thin flex items-center justify-between">Parallax <span className="font-pptelegraf text-[12px] text-[#6A6A6A]">Parallax Effect</span></h2>
                  <p className="text-sm font-thin font-pptelegraf text-[#FFFFFF75]">This project leverages JavaScript-driven animations and parallax scrolling to create an interactive, anime-inspired experience around Zenitsu Agatsuma.</p>
                  <div className="flex flex-wrap mt-2 gap-2 sm:gap-4">
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">HTML</span>
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">JAVASCRIPT</span>
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">CSS</span>
                  </div>
                </div>
              </div>
            </a>
            <a href="https://ronaldo7site.netlify.app/" target="_blank" rel="noopener noreferrer">
              <div className="details h-screen max-md:h-full max-md:py-10 text-white text-3xl font-bold">
                <div className="box w-3/4 max-md:w-full max-md:px-2">
                  <img className="w-full" draggable="false" src={urcristiano} alt="Ronaldo Project" />
                  <h2 className="text-2xl font-rmneue mt-3 font-thin flex items-center justify-between">GSAP <span className="font-pptelegraf text-[12px] text-[#6A6A6A]">Interactive Website</span></h2>
                  <p className="text-sm font-thin font-pptelegraf text-[#FFFFFF75]">Used GSAP JavaScript library to create smooth animations and interactive effects, enhancing the visual appeal and user engagement with dynamic motion elements</p>
                  <div className="flex flex-wrap mt-2 gap-2 sm:gap-4">
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">HTML</span>
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">JAVASCRIPT</span>
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">GSAP</span>
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">BOOTSTRAP</span>
                  </div>
                </div>
              </div>
            </a>
            <a href="https://apple-clone-webdesign.netlify.app/" target="_blank" rel="noopener noreferrer">
              <div className="details h-screen max-md:h-full max-md:py-10 text-white text-3xl font-bold">
                <div className="box w-3/4 max-md:w-full max-md:px-2">
                  <img className="w-full" draggable="false" src={appleVisionPro} alt="Apple Vision Pro Project" />
                  <h2 className="text-2xl font-rmneue mt-3 font-thin flex items-center justify-between">Apple website clone <span className="font-pptelegraf text-[12px] text-[#6A6A6A]">Landing Page</span></h2>
                  <p className="text-sm font-thin font-pptelegraf text-[#FFFFFF75]">A fully responsive Apple clone website, This website replicates Apple’s iconic minimal design, clean typography with bold sections and layouts.</p>
                  <div className="flex flex-wrap mt-2 gap-2 sm:gap-4">
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">HTML</span>
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">CSS</span>
                    <span className="text-sm font-thin max-sm:text-[10px] font-pptelegraf text-white border border-[#474747] p-1 px-2 rounded-lg">BOOTSTRAP</span>
                  </div>
                </div>
              </div>
            </a>
            
          </div>
        </div>
      </div>
    </React.Fragment>
  );
}

export default Project;
