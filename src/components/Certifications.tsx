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
    detail: "Course completion badge · December 14, 2026",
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
    title: "TensorFlow Developer Certificate in 2022: Zero to Mastery",
    issuer: "Udemy",
    detail: "Course completion certificate · August 2022",
  },
  {
    title: "AI Fluency for builders",
    issuer: "Anthropic Claude Academy",
    detail: "Course completion badge · December 14, 2026",
  },
];

type AdditionalCredential = {
  title: string;
  detail?: string;
  url?: string;
};

const additionalCredentials: AdditionalCredential[] = [
  { title: "Data Science: Transformers for Natural Language Processing" },
  {
    title: "Machine Learning with Python",
    detail: "IBM and Coursera · January 19, 2022",
    url: "https://www.coursera.org/account/accomplishments/verify/3ZBR5FMVXXA5",
  },
  {
    title: "Complete Machine Learning & Data Science Bootcamp 2022",
    detail: "Udemy · March 2022",
    url: "https://www.udemy.com/certificate/UC-fad2b411-faf5-4f31-a980-bf207f458478/",
  },
  { title: "IBM Data Science Specialization", detail: "IBM and Coursera · January 2022" },
  { title: "Data Engineering Masterclass – Data Vidhya" },
  { title: "Taming Big Data with Apache Spark and Python - Hands On!", detail: "Udemy · October 2022" },
  { title: "Apache Spark with Scala - Hands On with Big Data!", detail: "Udemy · September 2022" },
  { title: "Streaming Big Data with Spark Streaming and Scala", detail: "Udemy · November 2022" },
  { title: "Statistics For Data Science", detail: "Internshala · September 2022" },
  { title: "Google Data Analytics Specialization", detail: "Google and Coursera · April 2022" },
  { title: "BCG – Data Science Job Simulation" },
  { title: "British Airways – Data Science Job Simulation" },
  { title: "PwC Switzerland – Power BI Job Simulation" },
  { title: "Enhance Your Skill Set with Perl" },
  { title: "Verified International Academic Qualifications", detail: "World Education Services" },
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
          {additionalCredentials.map(({ title, detail, url }) => (
            <li key={title} className="border-b border-border py-3 text-sm">
              <p>{title}</p>
              {detail && <p className="text-muted-foreground">{detail}</p>}
              {url && (
                <a
                  aria-label={`Verify ${title}`}
                  className="text-data-blue underline underline-offset-4"
                  href={url}
                >
                  Verify credential
                </a>
              )}
            </li>
          ))}
        </ul>
      </details>
    </div>
  </section>
);

export default Certifications;
