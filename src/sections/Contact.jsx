import React from 'react';
import LineWrapper from '../components/LineWrapper';
import space from '../assets/spacetravel.mp4';
import resumePdf from '../assets/Amal_V_Frontend_Developer_Resume.pdf'; // Import the video file

function Contact() {
  return (
    <>
      <LineWrapper />
      <section id='contact' className="h-full relative py-14 text-white flex flex-col items-center overflow-hidden">
        {/* Background Video */}
        {/* <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
        >
          <source src={space} type="video/mp4" />
        </video> */}

        {/* Content Wrapper */}
        <div className="relative z-10 container max-lg:flex-col mx-auto flex md:justify-center">
          <div className='m-2'>
            <h2 className="text-3xl font-bold">Got a project?</h2>
            <h2 className='text-3xl font-thin'>Let's talk</h2>
          </div>
          <div className='m-2'>
            <img
              className='h-36 bg-cover max-w-full w-[40rem]'
              src="https://images.hdqwalls.com/download/blade-runner-2049-arts-s2-2560x1440.jpg"
              alt="Blade Runner Art"
            />
          </div>
        </div>

        {/* Divider Line */}
        <div className="relative z-10 line h-[1px] my-10 w-4/5 mb-0 bg-[#474747]"></div>

        {/* Contact Information */}
        <div className="relative z-10 container py-12 max-md:py-16 max-md:pb-24">
          <div className="name w-3/4 m-auto flex justify-between items-center max-md:flex-col font-pptelegraf">
            <div className="flex text-8xl font-Dimentions items-center justify-center max-md:mb-8 max-md:w-full mb-0">
              AMAL V
            </div>
            <div className="flex justify-between items-center max-lg:flex-col max-md:gap-6 md:gap-4 max-w-[400px] max-md:w-full max-md:justify-between">
              <div className='flex justify-between items-center w-full gap-6'>
                <a href="https://www.linkedin.com/in/amal-v-354356310/" className="text-white hover:underline">Lin<span>k</span>edi<span>n</span></a>
                <a href="https://github.com/amalvelloth" className="text-white hover:underline">Git<span>H</span>ub</a>
                <a href="https://behance.net/amalvelloth" className="text-white hover:underline"><span>B</span><span>e</span>hanc<span>e</span></a>
              </div>
              <a href="https://www.linkedin.com/in/amal-v-354356310/" target="_blank" rel="noopener noreferrer" className="bg-[#D6E0FF] lg:ml-10 py-3 px-4 text-black hover:underline">Let's collaborate</a>
              <a href={resumePdf} download="Amal_V_Frontend_Developer_Resume.pdf" className="border border-[#D6E0FF] py-3 px-4 text-[#D6E0FF] hover:underline">Download Resume</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
