
import { cn } from "@/lib/utils";

interface TimelineItem {
  company: string;
  role: string;
  period: string;
  location?: string;
  description: string;
  achievements: string[];
  technologies?: string[];
  logoUrl?: string;
}

const experiences: TimelineItem[] = [
  {
    company: "Augmented Intelligence (AUI)",
    role: "Forward Deployed Engineer",
    period: "November 2026–Present",
    description: "Business rules, routing, and evaluation for enterprise agent prototypes.",
    achievements: ["Prototyped a customer support agent migration on Apollo-1, expanding coverage from 5 to 12 explicit topics plus a fallback. Used execution traces to revise routing precedence so requests such as changing a subscription could reach the right workflow even when the user also mentioned a device fault.", "Built a 73-scenario evaluation suite that scored intent routing and answer quality separately, making it possible to distinguish a wrong route from a wrong answer. Tested knowledge grounding, multi-turn context, and adherence to support policies.", "Built a Delta Air Lines disruption recovery proof of concept, encoding seat availability, connection times, and fare rules in executable YAML policies. Used a 14-case local suite to test itinerary recommendations and simulated booking changes, and handed off trace-backed reproductions of confirmation and refund-routing failures."],
    technologies: ["Apollo-1", "YAML", "Agent Evaluation"],
    logoUrl: "/lovable-uploads/aui-logo.png"
  },
  {
    company: "Winlen Technologies",
    role: "Forward Deployed Engineer",
    period: "June–November 2026",
    description: "Customer-facing AI and software delivery for insurance workflows.",
    achievements: ["Shipped an LLM assistant embedded in PolicyPulse for Donegal Insurance Group. Business users could ask about the quote metrics, errors, and application performance they were viewing, with answers grounded in the report’s structured data.", "Integrated a follow-on Python/FastAPI and LangGraph agent with the existing C#/.NET and Vue application. Used Qdrant to retrieve documentation and schema context and streamed responses through SignalR while preserving the existing chat interface.", "Designed and implemented multi-tenant authentication and authorization for PolicyPulse, integrating Microsoft Entra ID and Amazon Cognito through OIDC and enforcing tenant scope and group-based resource permissions on protected APIs.", "Co-built an insurance claims intake prototype with two other engineers. Implemented Tesseract OCR and document parsing for files stored in Amazon S3, kept page references for extracted evidence, and routed conflicting or low-confidence fields to human review before packet assembly."],
    technologies: ["Python", "FastAPI", "LangGraph", "Qdrant", "C#/.NET", "Vue", "Azure DevOps"],
    logoUrl: "/lovable-uploads/winlen-logo.png"
  },
  {
    company: "University of Arizona, College of Engineering",
    role: "Volunteer Researcher, Surgical Perception",
    period: "June 2025–May 2026",
    location: "Tucson, AZ",
    description: "Computer vision research focused on endoscopic imagery.",
    achievements: ["Adapted SEEM/X-Decoder for promptable segmentation of surgical instruments and tissue in endoscopic imagery. Built modular PyTorch pipelines combining models such as Grounding DINO, SAM, and BLIP-2.", "Built stereo-aware EndoVis 2017 and 2018 data loaders and a reproducible evaluation workflow that exported mask overlays and reported Dice and IoU by class, sequence, and camera view. Ran end-to-end evaluations on EndoVis 2017 and smoke tests on EndoVis 2018."],
    technologies: ["PyTorch", "SAM", "Grounding DINO", "SEEM", "Dice / IoU"],
    logoUrl: "/lovable-uploads/vsi-lab-uofa.png"
  },
  {
    company: "NASA Jet Propulsion Laboratory",
    role: "Machine Learning Engineer · OML Copilot Research Collaboration",
    period: "January–May 2025",
    location: "Remote",
    description: "Developer tooling for a specialized systems modeling language.",
    achievements: ["Built a VS Code copilot for Ontological Modeling Language with NASA JPL collaborators. Grounded suggestions in retrieved examples and workspace dependencies, and used a Lark grammar and schema validation to check generated code and feed errors back into the model.", "Optimized the inference pipeline, reducing latency by approximately 80% in project testing. Presented the prototype and findings to JPL, University of Arizona, and BAE Systems stakeholders and at the onto:Nexus workshop."],
    technologies: ["Python", "LangChain", "RAG", "Lark", "VS Code"],
    logoUrl: "/lovable-uploads/7f3a93c9-f007-4606-a745-d2c2dbebd44b.png"
  },
  {
    company: "Los Alamos National Laboratory",
    role: "Data Science Research Intern",
    period: "May–August 2024",
    location: "Los Alamos, NM",
    description: "Applied ML research for legacy software and scientific simulation.",
    achievements: ["Benchmarked 12 open-source LLMs on legacy Fortran-to-C++ translation using compilation outcomes, error analysis, and CodeBLEU. Tested compiler-feedback loops for iterative correction and co-authored the resulting NAACL 2025 workshop paper.", "Fine-tuned Vision Transformers to forecast future timesteps from multivariate simulation imagery as part of a scientific foundation model research initiative."],
    technologies: ["LLM Evaluation", "CodeBLEU", "Vision Transformers"],
    logoUrl: "/lovable-uploads/3926183e-0908-4c50-9e55-408031bdb5e6.png"
  },
  {
    company: "Accenture",
    role: "Application Development Analyst",
    period: "2018–2021 · Promoted from Application Development Associate in 2020",
    description: "Application engineering and production support for Mondelēz International.",
    achievements: ["Became the primary engineering contact for 12 Mondelēz International applications after five months, handling change requests, leading critical incident calls, and supporting financial reconciliation workflows used by 50+ daily users.", "Diagnosed application and data-flow issues across C#/.NET and SQL Server, monitored ETL jobs and stored procedures, and translated customer requests into changes to application workflows, interfaces, and database structures."],
    technologies: ["C#/.NET", "SQL Server", "ETL"],
    logoUrl: "/lovable-uploads/55dd4af5-ea17-4614-a004-c52eaddc277a.png"
  },
  {
    company: "Ion Exchange",
    role: "Project Intern",
    period: "Summer 2017",
    location: "Mumbai, India",
    description: "",
    achievements: ["Supported PLC systems engineering at a water filtration plant."],
    technologies: ["PLC"]
  }
];

const getCompanyInitials = (company: string) =>
  company
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("") || "?";

const TimelineItem = ({ item, isLast }: { item: TimelineItem, isLast: boolean }) => (
  <div className="relative pl-8 pb-8">
    {/* Timeline line */}
    <div className={cn(
      "absolute top-0 left-0 h-full w-px bg-border",
      isLast ? "h-8" : ""
    )}></div>
    
    {/* Timeline dot */}
    <div className="absolute top-0 left-0 w-6 h-6 rounded-full bg-data-blue -translate-x-1/2 flex items-center justify-center">
      <div className="w-3 h-3 rounded-full bg-background"></div>
    </div>
    
    {/* Content */}
    <div className="bg-card rounded-lg p-6 border border-border shadow-sm">
      <div className="flex flex-wrap md:flex-nowrap justify-between items-start mb-2">
        <div className="flex items-center gap-3 mb-2 md:mb-0">
          <div className="w-8 h-8 md:w-10 md:h-10 flex-shrink-0">
            {item.logoUrl ? (
              <img 
                src={item.logoUrl} 
                alt={`${item.company} logo`}
                className="w-full h-full object-contain"
              />
            ) : (
              <div
                className="w-full h-full rounded-full bg-data-blue/10 text-data-blue flex items-center justify-center text-xs md:text-sm font-semibold"
                aria-label={`${item.company} initials`}
              >
                {getCompanyInitials(item.company)}
              </div>
            )}
          </div>
          <h3 className="text-xl font-bold text-foreground">{item.company}</h3>
        </div>
        <span className="text-sm text-muted-foreground bg-secondary px-2.5 py-1 rounded-full">{item.period}</span>
      </div>
      <h4 className="text-lg font-medium text-data-blue mb-3">{item.role}</h4>
      {item.location && (
        <p className="text-sm text-muted-foreground mb-3">{item.location}</p>
      )}
      
      {item.description && <p className="text-muted-foreground mb-4">{item.description}</p>}
      
      <div className="mb-4">
        <h5 className="text-sm font-semibold mb-2">Key Accomplishments:</h5>
        <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
          {item.achievements.map((achievement, idx) => (
            <li key={idx}>{achievement}</li>
          ))}
        </ul>
      </div>
      
      {item.technologies && item.technologies.length > 0 && (
        <div>
          <h5 className="text-sm font-semibold mb-2">Technologies:</h5>
          <div className="flex flex-wrap">
            {item.technologies.map((tech) => (
              <span key={tech} className="tag">{tech}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  </div>
);

const Experience = () => {
  return (
    <section id="experience" className="py-16 bg-secondary/30">
      <div className="section-container">
        <h2 className="section-title">Work Experience</h2>
        
        <div className="mt-12">
          {experiences.map((exp, idx) => (
            <TimelineItem 
              key={exp.company} 
              item={exp} 
              isLast={idx === experiences.length - 1} 
            />
          ))}
        </div>
        
        <div className="mt-12 bg-card p-6 rounded-lg border border-border">
          <h3 className="text-xl font-bold mb-2">Education</h3>
          <div className="space-y-4">
            <div className="flex flex-wrap justify-between items-start">
              <div>
                <h4 className="font-semibold">University of Arizona</h4>
                <p className="text-muted-foreground">Master of Science in Data Science</p>
              </div>
              <div className="text-right">
                <p className="font-medium">GPA: 4.0/4.0</p>
                <p className="text-muted-foreground">August 2023 - May 2025</p>
              </div>
            </div>
            
            <div className="flex flex-wrap justify-between items-start">
              <div>
                <h4 className="font-semibold">SVKM's Narsee Monjee Institute of Management Studies (NMIMS)</h4>
                <p className="text-muted-foreground">Bachelor of Technology in Electronics and Communications Engineering</p>
              </div>
              <div className="text-right">
                <p className="text-muted-foreground">2014 - 2018</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
