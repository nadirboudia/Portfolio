import React from "react";
import { Tilt } from "react-tilt";

import { motion } from "framer-motion";

import { styles } from "../../styles";
import { services } from "../../constants";
import  {SectionWrapper} from "../../hoc";
import { fadeIn, textVariant } from "../../utiles/motion";

const ServiceCard = ({ index, title, icon }) => (
  <Tilt className='xs:w-[250px] w-[250px] '>
    <motion.div
      variants={fadeIn("right", "spring", index * 0.5, 0.75)}
      className='w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card'
    >
      <div
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className='bg-[#151030] border-2 border-[#aaa6c3] rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col'
      >
        <img
          src={icon}
          alt='web-development'
          className='w-16 h-16 object-contain'
        />

       <h3 className="text-[20px] font-bold text-center bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 text-transparent bg-clip-text">
  {title}
</h3>

      </div>
    </motion.div>
  </Tilt>
);

const About = () => {
  return (
    <div className="w-full flex flex-col gap-10"> 
      {/* Container principal: flex-col w gap bin elements */}

      {/* Text Introduction - top-left */}
      <motion.div variants={textVariant()} className="self-start">
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>Overview.</h2>
      </motion.div>

      {/* Description - top-left / aligned start */}
      <motion.div className="self-start max-w-3xl">
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className='p-4 text-[#aaa6c3] text-[17px] rounded-md'
        >
          I'm a skilled software developer with experience in TypeScript and
          JavaScript, and expertise in frameworks like React, Node.js, and
          Three.js. I'm a quick learner and collaborate closely with clients to
          create efficient, scalable, and user-friendly solutions that solve
          real-world problems. Let's work together to bring your ideas to life!
        </motion.p>
      </motion.div>

      {/* Cards - centered */}
      <div className='mt-10 flex flex-wrap justify-center gap-10'>
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </div>
  );
};

const Sectionn = SectionWrapper(About, "about")
export default Sectionn;