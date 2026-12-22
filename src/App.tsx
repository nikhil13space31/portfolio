import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Mail, MapPin, Map, Layers, MonitorPlay, Menu, X } from 'lucide-react';
import GeoCursor from './components/GeoCursor';
import WaterRipples from './components/WaterRipples';
import ExperienceItem from './components/ExperienceItem';
import NigstImageGallery from './components/NigstImageGallery';
import ProjectCard from './components/ProjectCard';
import ContactSection from './components/ContactSection';
import PhotographyGallery from './components/PhotographyGallery';

const NAV_ITEMS = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
  { id: 'gallery', label: 'My Aesthetics' },
];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroExpanded, setHeroExpanded] = useState(false);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.18], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.18], [0, 50]);
  const bgOverlayOpacity = useTransform(scrollYProgress, [0, 0.25, 1], [0.08, 0.28, 0.38]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollMarker = window.scrollY + window.innerHeight * 0.32;
      let current = '';

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollMarker) {
          current = item.id;
        }
      }

      // Highlight Gallery when scrolled to the very bottom
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60) {
        current = 'gallery';
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground relative overflow-x-clip">
      <GeoCursor />
      <WaterRipples />

      {/* Full-Viewport Atmospheric Artwork Background */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          src="/hero-bg-hd.webp"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Scroll-adaptive dark tint for crisp glass contrast */}
        <motion.div
          style={{ opacity: bgOverlayOpacity }}
          className="absolute inset-0 bg-[#050a07]"
        />

        {/* Subtle edge vignette keeping the center sharp and vivid */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 45%, rgba(0, 0, 0, 0) 0%, rgba(5, 10, 7, 0.18) 65%, rgba(4, 8, 6, 0.58) 100%)',
          }}
        />
      </div>

      {/* Header Navigation */}
      <header className="fixed top-0 w-full z-50 glass-nav">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a
            href="#"
            className="font-mono text-primary font-bold tracking-tighter text-lg px-3 py-1 rounded-lg hover:bg-white/10 transition-colors"
          >
            NSV_
          </a>
          <nav className="hidden md:flex gap-1 text-sm font-medium" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setActiveSection(item.id)}
                  className={`relative px-3.5 py-1.5 rounded-lg transition-colors ${
                    isActive
                      ? 'text-primary font-semibold'
                      : 'text-foreground/80 hover:text-primary hover:bg-white/10'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-primary/15 border border-primary/45 shadow-[0_0_16px_rgba(0,255,102,0.22)] -z-10"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2.5 rounded-xl glass-pill text-foreground hover:text-primary transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Glass Dropdown Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              aria-label="Mobile navigation"
              className="md:hidden border-t border-white/12 bg-[#060f0a]/92 backdrop-blur-xl px-4 py-3 flex flex-col gap-1"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => {
                      setActiveSection(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors min-h-[44px] flex items-center ${
                      isActive
                        ? 'bg-primary/15 text-primary border border-primary/40 font-semibold'
                        : 'text-foreground/85 hover:bg-white/10 hover:text-primary'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Main Single Page Content */}
      <main id="main-content" className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-24 md:pt-28 pb-16 md:pb-24 space-y-16 md:space-y-28">
        {/* Hero Section */}
        <section className="min-h-[68vh] md:min-h-[82vh] flex flex-col justify-center relative">
          <motion.div style={{ opacity, y }} className="relative z-10 max-w-4xl">
            <div className="inline-flex items-center gap-2 font-sans text-sm font-medium text-primary mb-4 md:mb-5 px-4 py-1.5 rounded-full glass-pill">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Hello, I&apos;m
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight mb-3 md:mb-4 leading-tight hero-text-shadow">
              Nikhil Satya<br />Vardhan Kada
            </h1>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-medium text-foreground/90 mb-5 md:mb-6 hero-text-shadow">
              Geospatial AI Developer
            </h2>
            <div className="max-w-2xl mb-7 md:mb-10 glass-panel rounded-2xl p-5 md:p-6">
              <p
                className={`text-sm sm:text-base md:text-lg text-foreground/90 leading-relaxed ${
                  heroExpanded ? '' : 'line-clamp-3 md:line-clamp-none'
                }`}
              >
                Geospatial AI developer with 1+ year of combined full-time and internship experience building and deploying deep learning, LLM-powered, and full-stack GIS systems on UAV and satellite imagery. Fine-tuned SAM 3 ViT-H and U-Net for building and road extraction (91.33% building IoU, 96.61% recall on unseen regions) and shipped production geospatial platforms with FastAPI, Next.js, Gemini API, and GDAL/rasterio.
              </p>
              <button
                type="button"
                onClick={() => setHeroExpanded((prev) => !prev)}
                aria-expanded={heroExpanded}
                className="md:hidden mt-2 text-xs font-semibold text-primary hover:underline cursor-pointer"
              >
                {heroExpanded ? 'Show less' : 'Read more'}
              </button>
            </div>

            <div className="flex flex-wrap gap-3 font-sans text-sm">
              <a
                href="#contact"
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 shadow-[0_0_24px_rgba(0,255,102,0.3)] transition-all z-20 relative"
              >
                <Mail className="w-4 h-4" /> Get in Touch
              </a>
              <a
                href="https://github.com/nikhil13space31"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-xl glass-pill hover:border-primary/60 hover:text-primary transition-all z-20 relative"
              >
                <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.082.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" /></svg>
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/nikhil-satya-vardhan-kada/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-xl glass-pill hover:border-primary/60 hover:text-primary transition-all z-20 relative"
              >
                <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                LinkedIn
              </a>
              <div className="flex items-center gap-2 px-5 py-3 rounded-xl glass-pill text-foreground/85 z-20 relative">
                <MapPin className="w-4 h-4 text-primary" /> Kakinada, AP, India
              </div>
            </div>
          </motion.div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="scroll-mt-24">
          <div className="flex items-center gap-4 mb-12">
            <h3 className="text-3xl font-bold hero-text-shadow">Experience</h3>
            <div className="h-px bg-gradient-to-r from-primary/50 via-white/20 to-transparent flex-1"></div>
          </div>

          <div className="space-y-8 border-l border-primary/35 pl-6 md:pl-10 ml-2 md:ml-4">
            <ExperienceItem
              title="Geospatial AI Developer"
              company="Sthapatya Consultants Pvt. Ltd., Pune District, Maharashtra"
              date="Jul 2026 – Present · Full-time"
              description={[
                "Architected and shipped a full-stack geospatial property tax survey platform (FastAPI, Next.js, Flutter, MapLibre) with JWT authentication across web, mobile, and backend.",
                "Built an offline-first mobile app for property mapping, house numbering, imagery access, and secure data sync for field teams.",
                "Developed a drone imagery pipeline converting 100GB+ orthomosaics into Cloud-Optimized GeoTIFFs using GDAL/rasterio, served through TiTiler; implemented memory-safe processing and optimized large-file transfers for field deployment.",
              ]}
            />

            <ExperienceItem
              title="Geospatial Deep Learning Intern"
              company="NIGST, Survey of India, Hyderabad"
              date="Jan 2026 – Mar 2026"
              description={[
                "Designed an end-to-end deep learning pipeline for road network and building footprint extraction from UAV orthorectified imagery (106.76 km², ~7 cm GSD).",
                "Fine-tuned SAM 3 ViT-H (PEFT) and U-Net ResNet34 and built a late-fusion hybrid, achieving 91.33% building IoU and 96.61% recall; evaluated generalization on unseen geographic test regions.",
                "Debugged inference (box prompting, mask aggregation, thresholds) and added sliding-window inference with Hanning blending and morphological post-processing.",
                "Delivered georeferenced GeoJSON outputs (EPSG:32644) for ArcGIS/QGIS using PyTorch, HuggingFace, rasterio, and GeoPandas on NVIDIA RTX A5000 GPUs.",
              ]}
              customEmbed={<NigstImageGallery />}
            />

            <ExperienceItem
              title="GIS Analyst Intern"
              company="VMRDA, Govt. of Andhra Pradesh, Visakhapatnam"
              date="May 2025 – Jul 2025"
              description={[
                "Supported spatial analysis and geospatial data management for Master Plan 2041 (Visakhapatnam–Bheemunipatnam) using ArcGIS Pro.",
                "Analyzed public objections through spatial overlays and ran QA/QC across planning layers to protect data integrity for land use decisions.",
              ]}
            />

            <ExperienceItem
              title="AI & Cloud Intern"
              company="Edunet Foundation (AICTE)"
              date="Jun 2024 – Jul 2024"
              description={[
                "Deployed a college chatbot using IBM Cloud AI services; gained exposure to cloud-based AI workflows and deployment practices.",
              ]}
            />
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="scroll-mt-24">
          <div className="flex items-center gap-4 mb-12">
            <h3 className="text-3xl font-bold hero-text-shadow">Projects</h3>
            <div className="h-px bg-gradient-to-r from-primary/50 via-white/20 to-transparent flex-1"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <ProjectCard
              index={0}
              title="OrbisNik — GeoAI Platform (Sole Developer)"
              tags={["Next.js", "FastAPI", "Google Earth Engine", "Gemini API", "PostgreSQL/PostGIS", "Vercel", "Render"]}
              description="Built an LLM-powered interface where users query satellite imagery in plain language via the Gemini API to extract structured spatial and temporal parameters. Engineered a Google Earth Engine pipeline (Sentinel/Landsat) for NDVI, NDWI, EVI, True/False Color, and LULC classification with a Leaflet frontend for time-series analytics, deployed on Render and Vercel."
              link="https://orbisnik.vercel.app"
              icon={<Map className="w-8 h-8 text-primary" />}
            />

            <ProjectCard
              index={1}
              title="Cyclone & Flood Susceptibility Mapping"
              tags={["ArcGIS Pro", "AHP", "Multi-Hazard", "Hackathon"]}
              description="Built a multi-hazard susceptibility model with AHP-weighted overlays in ArcGIS Pro for the Build Bharat Through AI Hackathon (Apr 2025), paired with an interactive preparedness tool for real-time risk communication."
              icon={<MonitorPlay className="w-8 h-8 text-primary" />}
            />

            <ProjectCard
              index={2}
              title="Groundwater Quality Assessment using MCDM"
              tags={["ArcGIS", "MCDM", "AHP", "Spatial Analysis"]}
              description="Applied Analytical Hierarchy Process (AHP) and multi-criteria GIS overlay (May – Jun 2025) to map groundwater suitability and contamination risk, producing thematic maps to prioritize high-risk zones."
              icon={<Layers className="w-8 h-8 text-primary" />}
            />
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="scroll-mt-24">
          <div className="flex items-center gap-4 mb-10">
            <h3 className="text-3xl font-bold hero-text-shadow">Technical Skills</h3>
            <div className="h-px bg-gradient-to-r from-primary/50 via-white/20 to-transparent flex-1"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "Geospatial / GIS",
                items: [
                  "ArcGIS Pro",
                  "QGIS",
                  "Google Earth Engine",
                  "ERDAS Imagine",
                  "GeoPandas",
                  "GDAL & rasterio",
                  "PostGIS",
                  "MapLibre",
                  "Spatial QA/QC",
                ],
              },
              {
                title: "AI & Deep Learning",
                items: [
                  "PyTorch",
                  "HuggingFace",
                  "PEFT Fine-Tuning",
                  "Gemini API",
                  "IBM Cloud AI",
                ],
              },
              {
                title: "Languages",
                items: [
                  "Python",
                  "Java",
                  "SQL / MySQL",
                ],
              },
              {
                title: "Full-Stack & Deployment",
                items: [
                  "FastAPI",
                  "Next.js",
                  "Flutter",
                  "REST APIs",
                  "Docker",
                ],
              },
            ].map((category) => (
              <div key={category.title} className="glass-card rounded-2xl p-6">
                <div className="flex items-center gap-2.5 mb-4 border-b border-white/12 pb-2.5">
                  <span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_#00ff66]" />
                  <h4 className="font-mono text-sm uppercase tracking-wider text-primary font-bold">
                    {category.title}
                  </h4>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {category.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3.5 py-1.5 rounded-xl font-mono text-sm text-foreground/90 glass-pill hover:text-primary hover:border-primary/50 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="scroll-mt-24">
          <div className="flex items-center gap-4 mb-12">
            <h3 className="text-3xl font-bold hero-text-shadow">Education &amp; Certifications</h3>
            <div className="h-px bg-gradient-to-r from-primary/50 via-white/20 to-transparent flex-1"></div>
          </div>

          <div className="space-y-6">
            <div className="glass-card rounded-2xl p-8">
              <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                <div>
                  <h4 className="text-xl font-bold text-foreground">B.Tech in Geo-Informatics</h4>
                  <p className="text-primary font-mono mt-1">
                    Andhra University College of Engineering, Visakhapatnam
                  </p>
                </div>
                <div className="font-mono md:text-right space-y-1.5">
                  <div className="inline-block px-3 py-0.5 rounded-full text-xs font-semibold bg-primary/15 text-primary border border-primary/35">
                    Graduated
                  </div>
                  <div className="text-foreground/85 text-sm">2022 — 2026</div>
                  <div className="text-muted-foreground text-sm">CGPA: 7.94 / 10</div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="glass-card rounded-2xl p-6">
                <h4 className="font-mono text-sm font-semibold text-primary mb-3 border-b border-white/12 pb-2">
                  Certifications
                </h4>
                <ul className="space-y-2 text-sm text-foreground/85">
                  <li className="flex items-start gap-2"><span className="text-primary">▹</span>ESRI: GIS Basics, ArcGIS Pro Basics</li>
                  <li className="flex items-start gap-2"><span className="text-primary">▹</span>NPTEL: Deep Learning</li>
                  <li className="flex items-start gap-2"><span className="text-primary">▹</span>IBM: Journey to Cloud, Enterprise-grade AI</li>
                </ul>
              </div>

              <div className="glass-card rounded-2xl p-6">
                <h4 className="font-mono text-sm font-semibold text-primary mb-3 border-b border-white/12 pb-2">
                  Seminars & Events
                </h4>
                <p className="text-sm text-foreground/85 leading-relaxed">
                  DST-SERB Seminar on Geospatial Technologies, Andhra University (ISRS, ISG & OSGeo India)
                </p>
                <span className="inline-block mt-3 text-xs font-mono text-primary/90 px-2.5 py-1 rounded-full glass-pill">
                  Oct 2024
                </span>
              </div>

              <div className="glass-card rounded-2xl p-6">
                <h4 className="font-mono text-sm font-semibold text-primary mb-3 border-b border-white/12 pb-2">
                  Languages
                </h4>
                <div className="flex flex-wrap gap-2 text-xs font-mono">
                  <span className="px-2.5 py-1 rounded-full glass-pill text-foreground/90">English (Fluent)</span>
                  <span className="px-2.5 py-1 rounded-full glass-pill text-foreground/90">Telugu (Native)</span>
                  <span className="px-2.5 py-1 rounded-full glass-pill text-foreground/90">Hindi (Conversational)</span>
                  <span className="px-2.5 py-1 rounded-full glass-pill text-foreground/90">Japanese (Beginner)</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <ContactSection />

        {/* Photography Gallery Section */}
        <PhotographyGallery />
      </main>

      <footer className="relative z-10 border-t border-white/12 py-8 text-center text-foreground/75 font-mono text-sm backdrop-blur-xl bg-black/35">
        <p>Built by Nikhil Satya Vardhan Kada</p>
      </footer>
    </div>
  );
}
