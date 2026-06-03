import { Container } from "@/components/Container";
import { Heading } from "@/components/Heading";
import { Highlight } from "@/components/Highlight";
import { Paragraph } from "@/components/Paragraph";
import { Products } from "@/components/Products";
import { TechStack } from "@/components/TechStack";

export default function Home() {
  return (
    <Container>
      <span className="text-4xl">👋</span>
      <Heading className="font-black">
        Hello there! I&apos;m Ayebaemi Anwasi
      </Heading>
      <Paragraph className="max-w-xl mt-4">
        I&apos;m a Full-Stack Developer and{" "}
        <Highlight>Co-founder &amp; COO of BMP Inovations</Highlight> — a digital
        agency focused on transforming brands through expert web &amp; mobile
        development.
      </Paragraph>
      <Paragraph className="max-w-xl mt-4">
        With over <Highlight>5 years of experience</Highlight> and 10+ projects
        delivered, I specialize in building scalable, performance-optimized
        applications using React, Next.js, Python, and Django.
      </Paragraph>
      <Heading
        as="h2"
        className="font-black text-lg md:text-lg lg:text-lg mt-20 mb-4"
      >
        What I&apos;ve been working on
      </Heading>
      <Products />
      <TechStack />
    </Container>
  );
}
