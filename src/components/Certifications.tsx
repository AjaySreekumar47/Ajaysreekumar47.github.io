import { Award } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const courseBadges = [
  "Claude Platform 101",
  "AI Fluency for Builders",
];

const Certifications = () => (
  <section id="certifications" className="py-10 sm:py-16">
    <div className="section-container">
      <h2 className="section-title">Certifications</h2>
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
        {courseBadges.map((title) => (
          <Card key={title}>
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-lg">
                <Award aria-hidden="true" className="size-5 shrink-0 text-data-blue" />
                {title}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <p>Anthropic Claude Academy course completion badge</p>
              <time dateTime="2026-12-14">December 14, 2026</time>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

export default Certifications;
