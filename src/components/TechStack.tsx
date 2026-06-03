import Image from "next/image";
import React from "react";
import { Heading } from "./Heading";
import { twMerge } from "tailwind-merge";

export const TechStack = () => {
  const stack = [
    {
      title: "Next.js",
      src: "/images/logos/next.png",
      className: "h-10 w-14",
    },
    {
      title: "React",
      src: "/images/logos/next.png",
      className: "h-10 w-14",
    },
    {
      title: "React Native",
      src: "/images/logos/next.png",
      className: "h-10 w-14",
    },
    {
      title: "Node.js",
      src: "/images/logos/node.png",
      className: "h-10 w-12",
    },
    {
      title: "Python",
      src: "/images/logos/aws.webp",
      className: "h-10 w-10",
    },
    {
      title: "Django",
      src: "/images/logos/aws.webp",
      className: "h-10 w-10",
    },
    {
      title: "MongoDB",
      src: "/images/logos/aws.webp",
      className: "h-10 w-10",
    },
    {
      title: "TypeScript",
      src: "/images/logos/next.png",
      className: "h-10 w-14",
    },
    {
      title: "Tailwind CSS",
      src: "/images/logos/tailwind.png",
      className: "h-10 w-24",
    },
    {
      title: "Git",
      src: "/images/logos/vercel.png",
      className: "h-10 w-24",
    },
  ];

  const tools = [
    "Framer Motion",
    "Fabric.js",
    "LangChain",
    "Pinecone",
    "Expo",
    "SCSS",
    "REST APIs",
    "Liveblocks",
  ];

  return (
    <div>
      <Heading
        as="h2"
        className="font-black text-lg md:text-lg lg:text-lg mt-20 mb-4"
      >
        Tech Stack
      </Heading>
      <div className="flex flex-wrap">
        {stack.map((item) => (
          <Image
            src={item.src}
            key={item.title}
            width={`200`}
            height={`200`}
            alt={item.title}
            className={twMerge("object-contain mr-4 mb-4", item.className)}
          />
        ))}
      </div>
      <Heading
        as="h2"
        className="font-black text-lg md:text-lg lg:text-lg mt-10 mb-4"
      >
        Tools &amp; Libraries
      </Heading>
      <div className="flex flex-wrap gap-2">
        {tools.map((tool) => (
          <span
            key={tool}
            className="text-xs bg-gray-100 px-3 py-1 rounded-full text-secondary border border-neutral-200"
          >
            {tool}
          </span>
        ))}
      </div>
    </div>
  );
};
