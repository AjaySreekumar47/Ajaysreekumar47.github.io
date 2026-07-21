
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check, Copy, Mail, MapPin, Send } from "lucide-react";

const Contact = () => {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");

  const handleCopyEmail = async () => {
    try {
      if (!navigator.clipboard) {
        throw new Error("Clipboard access is unavailable");
      }

      await navigator.clipboard.writeText("ajaysreekumar.nmims@gmail.com");
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }

    window.setTimeout(() => setCopyStatus("idle"), 2000);
  };

  return (
    <section id="contact" className="py-16">
      <div className="section-container">
        <h2 className="section-title">Get In Touch</h2>
        
        <div className="grid md:grid-cols-2 gap-12 mt-12">
          {/* Contact Info */}
          <div>
            <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
            <p className="text-muted-foreground mb-8">
              Email is the primary way to get in touch about applied AI and software engineering work.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <Mail className="mr-4 h-6 w-6 text-data-blue" />
                <div>
                  <h4 className="font-medium">Email</h4>
                  <a 
                    href="mailto:ajaysreekumar.nmims@gmail.com?subject=Portfolio%20inquiry&body=Hi%20Ajay%2C%0D%0A%0D%0A"
                    className="text-muted-foreground hover:text-data-blue transition-colors"
                  >
                    ajaysreekumar.nmims@gmail.com
                  </a>
                </div>
              </div>
              
              <div className="flex items-start">
                <MapPin className="mr-4 h-6 w-6 text-data-blue" />
                <div>
                  <h4 className="font-medium">Location</h4>
                  <p className="text-muted-foreground">Jersey City, New Jersey</p>
                </div>
              </div>
            </div>
            
            <div className="mt-8 p-4 bg-secondary/50 rounded-lg border border-border">
              <h4 className="font-medium mb-2">Preferred Contact Method</h4>
              <p className="text-sm text-muted-foreground">
                Email is the best way to reach me.
              </p>
            </div>
          </div>
          
          {/* Email Action */}
          <div className="bg-card p-6 rounded-lg border border-border shadow-sm flex flex-col justify-center">
            <h3 className="text-xl font-bold mb-4">Send Me an Email</h3>
            <p className="text-muted-foreground mb-6">
              Use the email link below to get in touch directly.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild className="w-full gap-2">
                <a href="mailto:ajaysreekumar.nmims@gmail.com?subject=Portfolio%20inquiry&body=Hi%20Ajay%2C%0D%0A%0D%0A">
                  Email Ajay
                  <Send className="h-4 w-4" />
                </a>
              </Button>
              <Button
                type="button"
                variant="outline"
                className="w-full gap-2"
                onClick={handleCopyEmail}
                aria-live="polite"
              >
                {copyStatus === "copied" ? "Copied" : copyStatus === "error" ? "Copy failed" : "Copy Email"}
                {copyStatus === "copied" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
