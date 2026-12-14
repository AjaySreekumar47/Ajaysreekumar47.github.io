import { Award, ChevronDown } from "lucide-react";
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

const additionalCredentials = [
  "Data Science: Transformers for Natural Language Processing",
  "Machine Learning with Python",
  "Complete Machine Learning and Data Science Bootcamp 2022",
  "IBM Data Science Specialization",
  "Data Engineering Masterclass – Data Vidhya",
  "Taming Big Data with Apache Spark & Python",
  "Apache Spark with Scala – Hands On With Big Data",
  "Streaming Big Data with Spark Streaming & Scala",
  "Statistics For Data Science",
  "Google Data Analytics Specialization",
  "BCG – Data Science Job Simulation",
  "British Airways – Data Science Job Simulation",
  "PwC Switzerland – Power BI Job Simulation",
  "Enhancing Skill Set with Perl",
  "Verified International Academic Qualifications – World Education Services",
];

const credentialCount = featuredCredentials.length + additionalCredentials.length;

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
      <details className="group mt-6">
        <summary className="mx-auto flex w-fit cursor-pointer list-none items-center gap-2 rounded-md border border-border bg-background px-4 py-2 text-sm font-medium hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
          <span className="group-open:hidden">View all {credentialCount} certifications</span>
          <span className="hidden group-open:inline">Show featured certifications</span>
          <ChevronDown aria-hidden="true" className="size-4 transition-transform group-open:rotate-180" />
        </summary>
        <ul className="mt-6 grid gap-x-6 sm:grid-cols-2">
          {additionalCredentials.map((title) => (
            <li key={title} className="border-b border-border py-3 text-sm">
              {title}
            </li>
          ))}
        </ul>
      </details>
    </div>
  </section>
);

export default Certifications;
