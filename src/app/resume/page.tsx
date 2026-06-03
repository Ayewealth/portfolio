import { Container } from "@/components/Container";
import { Heading } from "@/components/Heading";
import { Highlight } from "@/components/Highlight";
import { Paragraph } from "@/components/Paragraph";
import { WorkHistory } from "@/components/WorkHistory";

export default function ResumePage() {
  return (
    <Container>
      <span className="text-4xl">💼</span>
      <Heading className="font-black">Work History</Heading>
      <Paragraph className="max-w-xl mt-4">
        With over <Highlight>5 years of experience</Highlight> and 10+ projects
        delivered, I&apos;ve led teams across startups and agencies — building
        scalable applications that drive real business growth.
      </Paragraph>
      <WorkHistory />
    </Container>
  );
}
