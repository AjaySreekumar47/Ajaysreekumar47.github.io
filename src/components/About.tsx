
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
              At <span className="highlight">Augmented Intelligence</span>, I turned support policies into agent workflows on Apollo-1. I expanded topic coverage from 5 to 12 plus a fallback and built a 73-scenario evaluation that scored routing and answer quality separately. The results helped me trace why a request to change plans could end up in device support.
            </p>
            <p>
              At <span className="highlight">Winlen Technologies</span>, I shipped an LLM assistant inside an insurer’s reporting product so business teams could ask questions about the quote metrics and errors they were already looking at. I also built tenant access controls and co-developed a claims intake prototype that sent uncertain fields to human reviewers.
            </p>
            <p>
              My research spans a grammar-checked VS Code copilot with <span className="highlight">NASA JPL</span>, a 12-model benchmark for Fortran-to-C++ translation at <span className="highlight">Los Alamos</span>, and vision-language models for surgical imagery at the University of Arizona.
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
