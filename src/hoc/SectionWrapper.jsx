import { motion } from "framer-motion";
import { staggerContainer } from "../utiles/motion";

const SectionWrapper = (Component, idName) =>
  function HOC() {
    return (
<motion.div className="w-full justify-center items-center flex  py-10 px-5">
  <motion.section
  variants={staggerContainer()}
  initial='hidden'
  whileInView='show'
  viewport={{ once: true, amount: 0.25 }}
  className={`min-h-screen flex flex-col w-[76%]  justify-start items-start relative z-0`}
>
  <span className='hash-span' id={idName}>
    &nbsp;
  </span>

  <Component />
</motion.section>
</motion.div>


    );
  };

export default SectionWrapper;