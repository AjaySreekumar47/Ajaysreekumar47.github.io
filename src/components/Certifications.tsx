import { Award } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const featuredCredentials = [
  {
    title: "AI Engineering: Agents",
    issuer: "Weights & Biases",
    detail: "Agentic workflows",
  },
  {
    title: "Claude Platform 101",
    issuer: "Anthropic Claude Academy",
    detail: "Course completion badge",
  },
  {
    title: "AI Agents Fundamentals",
    issuer: "Hugging Face",
    detail: "Agentic workflows",
  },
  {
    title: "AI Engineer Certification",
    issuer: "micro1",
    detail: "AI engineering and MLOps",
  },
  {
    title: "TensorFlow Developer Certificate for 2022",
    issuer: "Zero To Mastery",
    detail: "TensorFlow training",
  },
  {
    title: "AI Fluency for Builders",
    issuer: "Anthropic Claude Academy",
    detail: "Course completion badge",
  },
];

const Certifications = () => (
  <section id="certifications" className="py-10 sm:py-16">
    <div className="section-container">
      <h2 className="section-title">Featured Certifications</h2>
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {featuredCredentials.map(({ title, issuer, detail }) => (
          <Card key={title}>
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-lg">
                <Award aria-hidden="true" className="size-5 shrink-0 text-data-blue" />
                {title}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <p className="font-medium text-foreground">{issuer}</p>
              <p>{detail}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

export default Certifications;
