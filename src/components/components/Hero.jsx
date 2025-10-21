import { motion } from "framer-motion";
import { styles } from "../../styles";
import { ComputersCanvas } from "./canvas";

const Hero = () => {
  return (
    <section className="relative w-full h-screen mx-auto flex justify-center   ">
      <div
        className={`absolute  top-[110px] max-w-7xl  mx-auto w-full flex flex-row items-start gap-5`}
      >
        <div className="flex flex-col justify-center items-center mt-5">
          <div className="w-5 h-5 pr-5 rounded-full bg-[#915eff]" />
          <div className="w-1 sm:h-80 h-40 violet-gradient" />
        </div>
        <div>
          <h1 className={`${styles.heroHeadText} text-white `}>
            Hi I'm <span className="text-[#915eff]">Alladin</span>
          </h1>
          <p className={`${styles.heroSubText} mt-2 text-white-100`}>
            {" "}
            I’m a passionate Front-End Developer specializing in building
            modern, <br className="sm:block hidden" />
            responsive, and visually stunning web experiences.{" "}
          </p>
        </div>
      
    

      </div>

      <ComputersCanvas />

      <div className="absolute xs:bottom-20 bottom-0 flex justify-center items-end  ">
    <a href="#about">
    <div className="w-[25px] h-[50px] rounded-3xl border-4 border-[#aaa6c3] flex justify-center items-start p-2">
    <motion.div
      animate={{y : [0,24,0]}}
      transition={{
        duration:1.5,
        repeat:Infinity,
        repeatType:"loop"
      }}
      className="w-3 h-3 rounded-full bg-[#aaa6c3] mb-1 "
     
      
    />
    </div>

    </a>
      </div>
    </section>

  );
};

export default Hero;
