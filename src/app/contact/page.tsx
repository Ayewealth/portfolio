import { Contact } from "@/components/Contact";
import { Container } from "@/components/Container";
import { Heading } from "@/components/Heading";
import { Highlight } from "@/components/Highlight";
import { Paragraph } from "@/components/Paragraph";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Ayebaemi Anwasi",
  description:
    "Get in touch with Ayebaemi Anwasi — Full-Stack Developer and Co-founder of BMP Inovations.",
};

export default function ContactPage() {
  return (
    <Container>
      <span className="text-4xl">✉️</span>
      <Heading className="font-black mb-2">Contact Me</Heading>
      <Paragraph className="mb-10 max-w-xl">
        Reach out to me over email or fill up this contact form. I will get back
        to you ASAP — I promise.{" "}
      </Paragraph>
      <div className="mb-8 space-y-2">
        <Paragraph>
          📧 <Highlight>Ayebaemianwasi70@gmail.com</Highlight>
        </Paragraph>
        <Paragraph>
          📱 <Highlight>+234 815 113 4638</Highlight>
        </Paragraph>
      </div>
      <Contact />
    </Container>
  );
}
