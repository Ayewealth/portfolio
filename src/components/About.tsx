"use client";
import { Paragraph } from "@/components/Paragraph";
import Image from "next/image";

import { motion } from "framer-motion";

export default function About() {
  const images = [
    "https://images.unsplash.com/photo-1692544350322-ac70cfd63614?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxlZGl0b3JpYWwtZmVlZHw1fHx8ZW58MHx8fHx8&auto=format&fit=crop&w=800&q=60",
    "https://images.unsplash.com/photo-1692374227159-2d3592f274c9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxlZGl0b3JpYWwtZmVlZHw4fHx8ZW58MHx8fHx8&auto=format&fit=crop&w=800&q=60",
    "https://images.unsplash.com/photo-1692005561659-cdba32d1e4a1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxlZGl0b3JpYWwtZmVlZHwxOHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=60",
    "https://images.unsplash.com/photo-1692445381633-7999ebc03730?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxlZGl0b3JpYWwtZmVlZHwzM3x8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=60",
  ];
  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-10 my-10">
        {images.map((image, index) => (
          <motion.div
            key={image}
            initial={{
              opacity: 0,
              y: -50,
              rotate: 0,
            }}
            animate={{
              opacity: 1,
              y: 0,
              rotate: index % 2 === 0 ? 3 : -3,
            }}
            transition={{ duration: 0.2, delay: index * 0.1 }}
          >
            <Image
              src={image}
              width={200}
              height={400}
              alt="about"
              className="rounded-md object-cover transform rotate-3 shadow-xl block w-full h-40 md:h-60 hover:rotate-0 transition duration-200"
            />
          </motion.div>
        ))}
      </div>

      <div className="max-w-4xl">
        <Paragraph className="mt-4">
          Hello! I&apos;m Anwasi Prince Ayebaemi, a dedicated Full-Stack
          Developer and the Co-founder &amp; COO of BMP Inovations. Welcome to my
          corner of the digital world!
        </Paragraph>
        <Paragraph className="mt-4">
          With over 5 years of hands-on experience, I&apos;ve led teams through
          the successful delivery of 10+ projects, contributing to a 40% boost in
          overall productivity. I thrive on addressing complex challenges and
          staying at the forefront of technological advancements.
        </Paragraph>
        <Paragraph className="mt-4">
          Currently pursuing my Higher National Diploma (HND) in Computer
          Software Engineering at NIIT Institute, my technical proficiency is
          complemented by a passion for driving innovation and creating solutions
          that make a meaningful impact.
        </Paragraph>
        <Paragraph className="mt-4">
          As a co-founder, I&apos;ve experienced the full journey of building a
          digital agency from the ground up — from strategic planning and
          business development to recruiting and mentoring talented teams. This
          entrepreneurial drive fuels everything I build.
        </Paragraph>
        <Paragraph className="mt-4">
          I&apos;m passionate about solving problems, trying new things, and
          always open to learning. Whether it&apos;s crafting robust code,
          collaborating with cross-functional teams, or exploring emerging
          technologies like AI and Web3, I approach each project with a
          commitment to excellence.
        </Paragraph>
        <Paragraph className="mt-4">
          My goal is to keep building products that solve real problems and
          create value — whether through innovative startups, open-source
          contributions, or helping teams ship better software. I believe great
          technology is built at the intersection of clean code, thoughtful
          design, and genuine user empathy.
        </Paragraph>
        <Paragraph className="mt-4">
          Thank you for being here. I look forward to connecting, collaborating,
          and creating something remarkable together.
        </Paragraph>
      </div>
    </div>
  );
}
