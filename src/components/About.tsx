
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
              I’m a <span className="highlight">forward deployed engineer</span> with a master’s in data science and a background in enterprise software and applied ML research. I’m good at taking a workflow people know by heart but haven’t fully written down, figuring out the rules and exceptions with them, and turning it into software they can use.
            </p>
            <p>
              I build across the stack, from retrieval and multimodal models to the APIs, access controls, and interfaces that put them in users’ hands. I’ve shipped AI into an enterprise product, built evaluations that help engineers diagnose agent failures, and co-authored published research on LLM code translation. I can take a project from an open-ended customer conversation through implementation, testing, and rollout.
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
