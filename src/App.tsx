import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Check, Mail, Phone } from 'lucide-react';
import { WordsPullUp, WordsPullUpMultiStyle, ScrollRevealText } from './components/ui';

function Hero() {
  return (
    <section id="hero" className="h-screen w-full bg-black p-4 md:p-6 flex flex-col relative">
      <div className="relative w-full h-full rounded-2xl md:rounded-[2rem] overflow-hidden bg-zinc-900">

        {/* Background Video */}
        <video
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60 pointer-events-none" />
        <div className="absolute inset-0 noise-overlay opacity-[0.7] mix-blend-overlay pointer-events-none" />

        {/* Navbar */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 z-50">
          <nav className="bg-black rounded-b-2xl md:rounded-b-3xl px-4 py-2 md:px-8 flex items-center gap-3 sm:gap-6 md:gap-12 lg:gap-14">
            {['About', 'Services', 'Process', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-[10px] sm:text-xs md:text-sm font-medium transition-colors"
                style={{ color: 'rgba(225, 224, 204, 0.8)' }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#E1E0CC'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(225, 224, 204, 0.8)'}
              >
                {item}
              </a>
            ))}
          </nav>
        </div>

        {/* Hero Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 lg:p-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">

            <div className="md:col-span-8 flex items-end">
              <WordsPullUp
                text="DevWorth"
                showAsterisk={false}
                className="text-[18vw] sm:text-[16vw] md:text-[14vw] lg:text-[13vw] xl:text-[12vw] 2xl:text-[13vw] font-medium leading-[0.85] tracking-[-0.07em] text-[#E1E0CC]"
              />
            </div>

            <div className="md:col-span-4 flex flex-col items-start gap-6 pb-2 md:pb-6">
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-primary/70 text-xs sm:text-sm md:text-base leading-[1.2] max-w-sm"
              >
                We craft custom software, web & mobile apps, AI solutions, and enterprise platforms each built to deliver real value.
              </motion.p>

              <a href="#contact">
                <motion.button
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.7, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex items-center gap-2 hover:gap-3 bg-primary rounded-full pl-6 pr-1.5 py-1.5 transition-all duration-300"
                >
                  <span className="text-black font-medium text-sm sm:text-base">Start Your Project</span>
                  <div className="bg-black rounded-full w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-[#E1E0CC]" />
                  </div>
                </motion.button>
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="bg-black py-24 md:py-32 px-4 md:px-6">
      <div className="bg-[#101010] rounded-3xl md:rounded-[2.5rem] p-8 md:p-16 lg:p-24 max-w-6xl mx-auto flex flex-col items-center text-center">

        <p className="text-primary text-[10px] sm:text-xs uppercase tracking-widest mb-8 md:mb-12 font-medium">Built on Purpose</p>

        <WordsPullUpMultiStyle
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl max-w-3xl mx-auto leading-[0.95] sm:leading-[0.9] text-[#E1E0CC] mb-12 md:mb-16"
          segments={[
            { text: "DevWorth exists to create software that matters ", className: "font-normal" },
            { text: "for startups, enterprises, ", className: "font-serif italic" },
            { text: "and everyone in between.", className: "font-normal" }
          ]}
        />

        <div className="max-w-3xl mx-auto">
          <ScrollRevealText
            text="DevWorth Technologies was founded with a single, clear mission to engineer software that delivers you genuine worth. We believe that great software isn't just about features it's about solving real problems with elegance, scalability and thoughtful design. Our team brings together deep expertise to partner with businesses of all sizes."
            className="text-[#DEDBC8] text-xs sm:text-sm md:text-base leading-relaxed justify-center"
          />
        </div>

      </div>
    </section>
  );
}

function FeatureCard({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ scale: 0.95, opacity: 0 }}
      animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.95, opacity: 0 }}
      transition={{ delay, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`rounded-2xl md:rounded-3xl overflow-hidden ${className}`}
    >
      {children}
    </motion.div>
  );
}

function Services() {
  return (
    <section id="services" className="bg-black relative py-20 px-4 md:px-6">
      {/* Background Noise */}
      <div className="absolute inset-0 bg-noise opacity-[0.15] pointer-events-none" />

      <div className="max-w-[95%] xl:max-w-[1800px] w-full mx-auto relative z-10 flex flex-col">

        <div className="mb-12 md:mb-20 text-center">
          <div className="flex flex-col items-center justify-center gap-2">
            <WordsPullUp
              text="What We Build"
              className="text-[#E1E0CC] text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal"
            />
            <WordsPullUp
              text="End-to-end development from concept to deployment and beyond."
              className="text-gray-500 text-lg sm:text-xl md:text-2xl font-normal text-center"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-2 md:gap-1 lg:h-[480px]">

          {/* Card 1 */}
          <FeatureCard delay={0} className="relative h-[400px] md:h-auto group">
            <video
              src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_133058_0504132a-0cf3-4450-a370-8ea3b05c95d4.mp4"
              autoPlay loop muted playsInline
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6">
              <p className="text-[#E1E0CC] font-medium text-lg max-w-[200px] leading-tight">Software That Creates Worth.</p>
            </div>
          </FeatureCard>

          {/* Card 2 */}
          <FeatureCard delay={0.15} className="bg-[#212121] p-6 md:p-8 flex flex-col h-full border border-white/5 hover:border-white/10 transition-colors">
            <img src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171918_4a5edc79-d78f-4637-ac8b-53c43c220606.png&w=1280&q=85" alt="Icon" className="w-10 h-10 sm:w-12 sm:h-12 rounded object-cover mb-12" />

            <div className="flex items-start justify-between mb-8">
              <h3 className="text-[#E1E0CC] text-xl font-medium">Custom & Web Apps.</h3>
              <span className="text-gray-500 text-sm">(01)</span>
            </div>

            <ul className="space-y-4 mb-auto">
              {["Tailored solutions for unique needs", "Modern, responsive design", "Scalable & maintainable architecture", "Delight users and drive growth"].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary shrink-0" />
                  <span className="text-gray-400 text-sm">{item}</span>
                </li>
              ))}
            </ul>

            <a href="#contact" className="inline-flex items-center gap-2 text-[#E1E0CC] text-sm mt-8 hover:text-white group">
              Start project
              <ArrowRight className="w-4 h-4 -rotate-45 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </FeatureCard>

          {/* Card 3 */}
          <FeatureCard delay={0.3} className="bg-[#212121] p-6 md:p-8 flex flex-col h-full border border-white/5 hover:border-white/10 transition-colors">
            <img src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171741_ed9845ab-f5b2-4018-8ce7-07cc01823522.png&w=1280&q=85" alt="Icon" className="w-10 h-10 sm:w-12 sm:h-12 rounded object-cover mb-12" />

            <div className="flex items-start justify-between mb-8">
              <h3 className="text-[#E1E0CC] text-xl font-medium">Mobile & AI Solutions.</h3>
              <span className="text-gray-500 text-sm">(02)</span>
            </div>

            <ul className="space-y-4 mb-auto">
              {["Native and cross-platform", "Fast, intuitive experiences", "Intelligent automation", "Predictive models & AI features"].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary shrink-0" />
                  <span className="text-gray-400 text-sm">{item}</span>
                </li>
              ))}
            </ul>

            <a href="#contact" className="inline-flex items-center gap-2 text-[#E1E0CC] text-sm mt-8 hover:text-white group">
              Start project
              <ArrowRight className="w-4 h-4 -rotate-45 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </FeatureCard>

          {/* Card 4 */}
          <FeatureCard delay={0.45} className="bg-[#212121] p-6 md:p-8 flex flex-col h-full border border-white/5 hover:border-white/10 transition-colors">
            <img src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171809_f56666dc-c099-4778-ad82-9ad4f209567b.png&w=1280&q=85" alt="Icon" className="w-10 h-10 sm:w-12 sm:h-12 rounded object-cover mb-12" />

            <div className="flex items-start justify-between mb-8">
              <h3 className="text-[#E1E0CC] text-xl font-medium">Enterprise & SaaS.</h3>
              <span className="text-gray-500 text-sm">(03)</span>
            </div>

            <ul className="space-y-4 mb-auto">
              {["From MVP to enterprise-grade", "Mission-critical operations", "Performance & security first", "Robust & compliant systems"].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary shrink-0" />
                  <span className="text-gray-400 text-sm">{item}</span>
                </li>
              ))}
            </ul>

            <a href="#contact" className="inline-flex items-center gap-2 text-[#E1E0CC] text-sm mt-8 hover:text-white group">
              Start project
              <ArrowRight className="w-4 h-4 -rotate-45 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </FeatureCard>

        </div>
      </div>
    </section>
  );
}

function ProcessStep({ number, title, desc, delay }: { number: string, title: string, desc: string, delay: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ y: 20, opacity: 0 }}
      animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
      transition={{ delay, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col border-t border-white/10 pt-6"
    >
      <span className="text-primary/50 text-sm mb-4 font-serif italic">{number}</span>
      <h4 className="text-[#E1E0CC] text-lg font-medium mb-3">{title}</h4>
      <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
    </motion.div>
  );
}

function Process() {
  const steps = [
    { title: "Discover & Plan", desc: "We listen, learn, and map out architecture, technology stack, and a clear roadmap." },
    { title: "Design", desc: "Beautiful, intuitive interfaces designed with UX at the heart of everything we do." },
    { title: "Develop", desc: "Agile development with continuous integration and clean, well-documented code." },
    { title: "Test & Deploy", desc: "Rigorous testing and smooth, zero-downtime deployment with monitoring." }
  ];

  return (
    <section id="process" className="bg-black py-24 md:py-32 px-4 md:px-6 relative">
      <div className="absolute inset-0 bg-noise opacity-[0.15] pointer-events-none" />
      <div className="max-w-6xl mx-auto relative z-10">

        <div className="mb-16">
          <p className="text-primary text-[10px] sm:text-xs uppercase tracking-widest mb-6 font-medium">How We Work</p>
          <h2 className="text-[#E1E0CC] text-3xl sm:text-4xl md:text-5xl font-normal max-w-2xl">
            A disciplined, transparent workflow from idea to launch and beyond.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {steps.map((step, i) => (
            <ProcessStep
              key={i}
              number={`0${i + 1}`}
              title={step.title}
              desc={step.desc}
              delay={i * 0.15}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="bg-black py-20 px-4 md:px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start justify-between gap-12">

        <div className="max-w-md">
          <h2 className="text-[#E1E0CC] text-4xl sm:text-5xl font-medium mb-6">Let's Build Together.</h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-8">
            Have a project in mind? We'd love to hear from you. We partner with forward-thinking companies to create software that truly matters.
          </p>

          <div className="flex flex-col gap-4">
            <a href="mailto:info@devworthtechnologies.com" className="flex items-center gap-3 text-[#E1E0CC] hover:text-primary transition-colors group">
              <Mail className="w-5 h-5 text-gray-500 group-hover:text-primary transition-colors" />
              <span className="text-sm font-medium">info@devworthtechnologies.com</span>
            </a>
            <a href="tel:+919876543210" className="flex items-center gap-3 text-[#E1E0CC] hover:text-primary transition-colors group">
              <Phone className="w-5 h-5 text-gray-500 group-hover:text-primary transition-colors" />
              <span className="text-sm font-medium">+91 9876543210</span>
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-8 md:text-right">
          <div>
            <h4 className="text-white font-medium mb-4">Company</h4>
            <ul className="space-y-2">
              {['About', 'Services', 'Process', 'Contact'].map(item => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="text-gray-500 hover:text-[#E1E0CC] text-sm transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>

      <div className="max-w-6xl mx-auto mt-20 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-gray-600 text-xs">© {new Date().getFullYear()} DevWorth Technologies. All rights reserved.</p>
        <div className="flex gap-4">
          <a href="#" className="text-gray-600 hover:text-white text-xs transition-colors">LinkedIn</a>
          <a href="#" className="text-gray-600 hover:text-white text-xs transition-colors">GitHub</a>
          <a href="#" className="text-gray-600 hover:text-white text-xs transition-colors">X</a>
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <div className="bg-black min-h-screen text-white selection:bg-primary selection:text-black font-sans">
      <Hero />
      <About />
      <Services />
      <Process />
      <Footer />
    </div>
  );
}

export default App;
