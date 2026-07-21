
import { Button } from "@/components/ui/button";

const About = () => {
  return (
    <section id="about" className="bg-card py-8">
      <div className="section-container py-8">
        <h2 className="section-title">About Me</h2>
        
        <div className="grid md:grid-cols-2 gap-6 items-center">
          {/* Left column - Image */}
          <div className="bg-secondary/50 rounded-lg p-3 border border-border flex justify-center">
            <div className="aspect-square w-3/4 rounded-lg overflow-hidden">
              <img 
                src="/lovable-uploads/addda4bd-1bea-419f-8324-3ef467305ba7.png" 
                alt="Ajay Sreekumar" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          {/* Right column - Content */}
          <div className="flex flex-col justify-center space-y-3">
            <p>
              I'm a <span className="highlight">Forward Deployed Engineer</span> at <span className="highlight">Winlen Technologies</span>, contributing to applied AI and software engineering projects{" "}across product workflows including agentic automation, dashboards, integrations, and data-driven internal tools.
            </p>
            
            <p>
              My work connects business requirements with production-oriented software components including
              <span className="highlight"> backend services</span>,
              <span className="highlight"> workflow logic</span>,
              <span className="highlight"> APIs</span>, and user-facing dashboards.
            </p>
            
            <p>
              My focus areas include <span className="highlight">production-oriented applied AI</span>,
              <span className="highlight"> LLM systems</span>,
              <span className="highlight"> retrieval-augmented generation</span>,
              <span className="highlight"> agentic workflows</span>, multimodal AI, and practical software engineering. My experience also includes work with the University of Arizona, NASA Jet Propulsion Laboratory, Los Alamos National Laboratory, and Accenture.
            </p>
            
            <div className="flex flex-wrap gap-3 mt-1">
              <Button variant="outline" asChild>
                <a href="#experience">View Experience</a>
              </Button>
              <Button variant="ghost" asChild>
                <a href="#skills">See My Skills</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
