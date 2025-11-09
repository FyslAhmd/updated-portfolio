"use client";

import Image from "next/image";

export function AboutMeSection() {
  const technologies = [
    "tailwindcss",
    "daisyui",
    "javascript",
    "react.js",
    "node.js",
    "express.js",
    "mongoDB",
    "git",
    "github",
    "figma",
  ];

  const mernStack = [
    {
      name: "MongoDB",
      icon: "/assets/icons/mongodb.svg",
      letter: "M",
      color: "#47a248",
      textColor: "white",
    },
    {
      name: "Express.js",
      icon: "/assets/icons/express.svg",
      letter: "E",
      color: "white",
      textColor: "black",
    },
    {
      name: "React.js",
      icon: "/assets/icons/react.svg",
      letter: "R",
      color: "#61dafb",
      textColor: "black",
    },
    {
      name: "Node.js",
      icon: "/assets/icons/node.svg",
      letter: "N",
      color: "#8cc84b",
      textColor: "black",
    },
  ];

  return (
    <section id="aboutMe" className="max-w-7xl mx-auto px-4">
      <div className="flex flex-col-reverse lg:flex-row lg:justify-between lg:items-center mx-auto my-20 bg-[#191919] rounded-lg py-10">
        {/* Left Content */}
        <div className="flex-1 px-4 lg:px-20 space-y-6">
          <h3 className="text-[#1788ae] text-xl md:text-4xl font-bold">
            ABOUT ME
          </h3>
          <p className="md:text-lg font-medium text-justify">
            My goal is to excel as a front-end developer by utilizing my skills
            in HTML, CSS, JavaScript, Tailwind CSS, and React.js. I am dedicated
            to crafting responsive, user-friendly web interfaces that enhance
            user experience and performance. With a strong foundation in modern
            web technologies and a collaborative mindset, I strive to contribute
            to impactful projects, support team growth, and drive digital
            innovation
          </p>

          {/* Technologies Tags */}
          <ul className="flex flex-wrap gap-2 mt-2">
            {technologies.map((tech, index) => (
              <li
                key={index}
                className="border rounded-[50px] border-[#999] px-2.5 py-[5px] text-sm md:text-base"
              >
                #{tech}
              </li>
            ))}
          </ul>

          {/* MERN Stack Tooltip Section */}
          <section className="">
            <div className="tooltip-main">
              <div className="tooltip-container">
                {mernStack.map((item, index) => (
                  <div
                    key={index}
                    className={`tooltip-icon ${item.name.toLowerCase().split('.')[0]}`}
                    style={{ color: item.color }}
                  >
                    <Image
                      src={item.icon}
                      alt={item.name.toLowerCase()}
                      width={48}
                      height={48}
                    />
                    <span>{item.letter}</span>
                    <div
                      className="tooltip"
                      style={{
                        backgroundColor: item.color,
                        color: item.textColor,
                      }}
                    >
                      <span>{item.name}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Right Image */}
        <div className="flex-1">
          <Image
            className="hidden lg:block"
            src="/assets/images/coder.svg"
            alt="Coder illustration"
            width={500}
            height={500}
          />
        </div>
      </div>
    </section>
  );
}
