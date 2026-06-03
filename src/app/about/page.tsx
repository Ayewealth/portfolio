import { Container } from "@/components/Container";
import { Heading } from "@/components/Heading";
import { Metadata } from "next";
import About from "@/components/About";

export const metadata: Metadata = {
  title: "About | Ayebaemi Anwasi",
  description:
    "Learn more about Ayebaemi Anwasi — a Full-Stack Developer and Co-founder of BMP Inovations with 5+ years of experience.",
};

export default function AboutPage() {
  return (
    <Container>
      <span className="text-4xl">💬</span>
      <Heading className="font-black">About Me</Heading>
      <About />
    </Container>
  );
}
