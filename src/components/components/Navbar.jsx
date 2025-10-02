import { Link } from "react-router-dom";
import { useState } from "react";
import { styles } from "../../Styles";
import { navLinks } from "../../constants";
import { logo, menu, close } from "../../assets/assets";

const Navbar = () => {
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  console.log(toggle);
  return (
    <nav
      className={` ${styles.paddingX} w-full flex items-center  fixed top-0 sm:h-17 h-14 z-20 bg-[#050816]  `}
    >
      <div className="w-[95%] flex  justify-between items-center max-y-7xl      ">
        <Link
          to="/"
          className="flex items-center gap-2"
          onClick={() => {
            setActive("");
            setToggle(!toggle);
            window.scrollTo(0, 0);
          }}
        >
          <img src={logo} alt="logo" className="w-9 h-9 object-contain  " />
          <p className="text-white text-[18px] font-bold cursor-pointer flex">
            Allaa Eddine &nbsp;
            <span className="sm:block hidden ">| JS Mastery </span>
          </p>
        </Link>
        <ul className="list-none hidden sm:flex flex-row gap-10 ">
          {navLinks.map((item) => (
            <li
              key={item.id}
              className={`${
                active === item.title ? "text-white" : "text-[#aaa6c3]"
              } hover:text-white text-[18px] font-medium cursor-pointer`}
              onClick={() => setActive(item.title)}
            >
              <a href={`#${item.id}`}>{item.title}</a>
            </li>
          ))}
        </ul>

        <div className="sm:hidden flex flex-1 justify-end items-center ">
          <img
            src={toggle ? close : menu}
            alt="menu"
            className="w-[28px] h-[28px] object-contain cursor-pointer"
            onClick={() => {
              setToggle((prev) => !prev);
            }}
          />
          <div
            className={`${
              !toggle ? "hidden" : "flex"
            }  black-gradient absolute top-20 justify-center min-w-[140px] h-25  z-10 rounded-xl  `}
          >
            <ul className="list-none flex flex-col gap-1  w-[80%]  justify-center   ">
              {navLinks.map((item) => (
                <li
                  key={item.id}
                  className={`${
                    active === item.title ? "text-white" : "text-[#aaa6c3]"
                  } hover:text-white text-[16px] font-medium cursor-pointer `}
                  onClick={() => {
                    setToggle(!toggle);
                    setActive(item.title);
                  }}
                >
                  <a href={`#${item.id}`}>{item.title}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
