import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Reset after 3 seconds
      setTimeout(() => {
        setIsSuccess(false);
        // Optional: clear form here
        (e.target as HTMLFormElement).reset();
      }, 3000);
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 px-6 lg:px-12 max-w-7xl mx-auto border-t border-[#2a2a28]">
       <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="font-serif text-4xl md:text-5xl tracking-tight mb-8">Start the <span className="italic text-theme-accent">conversation.</span></h2>
            <p className="text-theme-muted font-light mb-12 max-w-md">
              We are ready to guide you through your next real estate journey. Reach out to schedule a private consultation.
            </p>

            <div className="space-y-8">
              <div>
                <p className="uppercase tracking-[0.15em] text-[10px] text-theme-muted mb-3">Office</p>
                <p className="font-light text-lg">4500 N Camelback Rd<br/>Scottsdale, AZ 85251</p>
              </div>
              <div>
                <p className="uppercase tracking-[0.15em] text-[10px] text-theme-muted mb-3">Contact</p>
                <p className="font-light text-lg">hello@formsjamiljs.com<br/>+1 (480) 555-0199</p>
              </div>
            </div>
          </div>

          <div>
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <input required type="text" placeholder="First Name" className="w-full bg-transparent border-b border-theme-line pb-3 focus:outline-none focus:border-theme-accent transition-colors font-light placeholder-theme-muted/50 text-lg" />
                <input required type="text" placeholder="Last Name" className="w-full bg-transparent border-b border-theme-line pb-3 focus:outline-none focus:border-theme-accent transition-colors font-light placeholder-theme-muted/50 text-lg" />
              </div>
              <input required type="email" placeholder="Email Address" className="w-full bg-transparent border-b border-theme-line pb-3 focus:outline-none focus:border-theme-accent transition-colors font-light placeholder-theme-muted/50 text-lg" />
              <textarea required placeholder="Message" rows={4} className="w-full bg-transparent border-b border-theme-line pb-3 focus:outline-none focus:border-theme-accent transition-colors font-light placeholder-theme-muted/50 text-lg resize-none"></textarea>
              
              <button 
                type="submit" 
                disabled={isSubmitting || isSuccess}
                className="relative px-10 py-5 bg-theme-text text-theme-bg uppercase tracking-[0.2em] text-xs font-semibold hover:bg-theme-accent hover:text-white transition-colors duration-300 mt-4 overflow-hidden disabled:opacity-80 min-w-[200px]"
              >
                <AnimatePresence mode="wait">
                  {isSuccess ? (
                    <motion.div
                      key="success"
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -20, opacity: 0 }}
                      className="absolute inset-0 flex items-center justify-center text-white bg-theme-accent"
                    >
                      <Check size={20} className="mr-2" /> Sent
                    </motion.div>
                  ) : isSubmitting ? (
                    <motion.div
                      key="submitting"
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -20, opacity: 0 }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      Sending...
                    </motion.div>
                  ) : (
                    <motion.div
                      key="default"
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -20, opacity: 0 }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      Send Message
                    </motion.div>
                  )}
                </AnimatePresence>
                <span className="opacity-0">Send Message</span>
              </button>
            </form>
          </div>
       </div>

       <div className="mt-32 pt-8 border-t border-[#2a2a28] flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-theme-muted font-light">
         <p>&copy; {new Date().getFullYear()} forms.JamilJS Real Estate. All rights reserved.</p>
         <div className="flex gap-8 uppercase tracking-[0.2em]">
           <a href="#" className="hover:text-theme-accent transition-colors">Instagram</a>
           <a href="#" className="hover:text-theme-accent transition-colors">LinkedIn</a>
           <a href="#" className="hover:text-theme-accent transition-colors">Twitter</a>
         </div>
       </div>
    </section>
  );
}
