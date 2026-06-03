import sidefolioAceternity from "public/images/sidefolio-aceternity-2.png";
import sidefolioAceternity2 from "public/images/sidefolio-aceternity-2.png";
import sidefolioAlgochurn from "public/images/sidefolio-algochurn.png";
import sidefolioAlgochurn2 from "public/images/sidefolio-algochurn.png";
import sidefolioMoonbeam from "public/images/sidefolio-moonbeam.png";
import sidefolioMoonbeam2 from "public/images/sidefolio-moonbeam-2.png";
import sidefolioTailwindMasterKit from "public/images/sidefolio-tailwindmasterkit.png";
import sidefolioTailwindMasterKit2 from "public/images/sidefolio-tailwindmasterkit-2.png";

export const products = [
  {
    href: "#",
    title: "OpenMinds",
    description:
      "A comprehensive online course platform where users can buy courses, join or host classes, and find mentors — built with React, Django, and Python.",
    thumbnail: sidefolioAceternity,
    images: [sidefolioAceternity, sidefolioAceternity2],
    stack: ["Python", "Django", "React", "SCSS"],
    slug: "openminds",
    content: (
      <div>
        <p>
          OpenMinds is an innovative online course platform designed to provide a
          seamless and engaging learning experience globally. The platform allows
          users to purchase courses, join live classes, host their own sessions, and
          connect with mentors in their field of interest.
        </p>
        <p>
          Built as a full-stack application, OpenMinds leverages React for a
          dynamic frontend experience and Python with Django Rest Framework for a
          robust and scalable backend. The platform is optimized for high
          performance and scalability, ensuring a smooth experience for users
          worldwide.
        </p>
        <p>
          The project involved maintaining high code quality through regular reviews
          and staying updated with industry trends to drive ongoing innovation.
          The user interface was designed with web accessibility standards in mind,
          making learning accessible to everyone.
        </p>
      </div>
    ),
  },
  {
    href: "#",
    title: "Quill",
    description:
      "An AI-driven tool that lets users chat with and query their PDF documents — powered by OpenAI, LangChain, and Pinecone.",
    thumbnail: sidefolioAlgochurn,
    images: [sidefolioAlgochurn, sidefolioAlgochurn2],
    stack: ["Next.js", "TypeScript", "LangChain", "Pinecone", "Tailwind CSS"],
    slug: "quill",
    content: (
      <div>
        <p>
          Quill is an AI-powered tool that revolutionizes how users interact with
          their PDF documents. Through a natural chat interface, users can query,
          search, and extract insights from their documents without manual digging.
        </p>
        <p>
          The tech stack combines Next.js for the frontend, Tailwind CSS for modern
          responsive styling, OpenAI for natural language processing, Pinecone for
          vector search, and LangChain for chaining together AI-driven operations.
        </p>
        <p>
          This ongoing project involves continuous updates and improvements to
          enhance functionality and user experience. Regular refinements expand its
          capabilities and improve performance, demonstrating proficiency in
          leveraging advanced AI technologies and modern web development tools.
        </p>
      </div>
    ),
  },
  {
    href: "#",
    title: "Promptopia",
    description:
      "A platform for discovering and utilizing API prompts — streamlining the process of finding prompts for developers.",
    thumbnail: sidefolioMoonbeam,
    images: [sidefolioMoonbeam, sidefolioMoonbeam2],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    slug: "promptopia",
    content: (
      <div>
        <p>
          Promptopia is a developer-focused platform designed to simplify the
          process of discovering and utilizing API prompts. It addresses a specific
          need in the developer community by providing quick and easy access to a
          wide range of prompts.
        </p>
        <p>
          The platform features a user-friendly interface that streamlines
          developers' workflows, making it faster and more efficient to find the
          right prompts for their projects. Built and deployed using Next.js,
          Promptopia showcases the ability to design and develop tools that serve
          practical developer needs.
        </p>
      </div>
    ),
  },
  {
    href: "#",
    title: "Figma Clone",
    description:
      "A real-time collaborative design tool inspired by Figma — built with Next.js, Fabric.js, Canvas API, and Liveblocks.",
    thumbnail: sidefolioTailwindMasterKit,
    images: [sidefolioTailwindMasterKit, sidefolioTailwindMasterKit2],
    stack: ["Next.js", "Fabric.js", "Canvas API", "Liveblocks", "Tailwind CSS"],
    slug: "figma-clone",
    content: (
      <div>
        <p>
          This Figma clone is a real-time collaborative design tool that brings the
          power of online design collaboration to the browser. Users can create,
          edit, and collaborate on designs in real time, mirroring the core
          functionality of professional design tools.
        </p>
        <p>
          The application is built using Next.js as the foundation, with Fabric.js
          and the HTML Canvas API powering the design canvas. Liveblocks provides
          the real-time collaboration infrastructure, allowing multiple users to
          work together seamlessly. Tailwind CSS handles the styling, creating a
          clean and modern interface.
        </p>
        <p>
          This project demonstrates proficiency in building interactive,
          collaborative web applications and showcases the ability to work with
          complex frontend technologies to create innovative solutions.
        </p>
      </div>
    ),
  },
];
