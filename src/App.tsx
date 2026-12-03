import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import { onAuthStateChanged } from 'firebase/auth';
import { DEFAULT_SITE_CONTENT } from './data/portfolioData';
import {
  LOCALIZED_SITE_CONTENT,
  SUPPORTED_LANGUAGES,
  UI_STRINGS,
  type SupportedLanguage,
} from './data/translations';
import { auth } from './firebase';
import type { SiteContent } from './types/portfolio';
import { detectSwipeDirection } from './utils/portfolioLogic';
import { checkUserIsAdmin, fetchPublishedSiteContent } from './utils/siteContentService';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeDivider } from './components/MarqueeDivider';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectDemoLightbox } from './components/ProjectDemoLightbox';
import { AdminStudioModal, type AdminTabId } from './components/AdminStudioModal';

const SECTION_ORDER = ['accueil', 'apropos', 'services', 'projets', 'temoignages', 'contact'];
const LANGUAGE_STORAGE_KEY = 'nexflow_lang';

function getInitialLanguage(): SupportedLanguage {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved && SUPPORTED_LANGUAGES.some((l) => l.code === saved)) {
      return saved as SupportedLanguage;
    }
  } catch {
    // Ignore storage read restrictions
  }
  return 'en';
}

export default function App() {
  const [language, setLanguage] = useState<SupportedLanguage>(getInitialLanguage);
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });

  const [siteContent, setSiteContent] = useState<SiteContent>(DEFAULT_SITE_CONTENT);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  const [activeSection, setActiveSection] = useState<string>('accueil');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [preselectedSubject, setPreselectedSubject] = useState<string>('');
  const [adminModal, setAdminModal] = useState<{
    open: boolean;
    tab?: AdminTabId;
    projectId?: string;
  }>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('admin') === '1' || window.location.hash === '#admin') {
        return { open: true, tab: 'general' };
      }
    }
    return { open: false };
  });

  const gestureStart = useRef<{ x: number; y: number } | null>(null);

  // Firebase Auth listener -> resolves owner-only admin status
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      const verifiedAdmin = await checkUserIsAdmin(nextUser);
      setIsAdmin(verifiedAdmin);
    });
    return () => unsubscribe();
  }, []);

  // Load published CMS content from Firestore for all visitors
  useEffect(() => {
    let active = true;
    fetchPublishedSiteContent(DEFAULT_SITE_CONTENT)
      .then((remote) => {
        if (active) {
          setSiteContent(remote);
        }
      })
      .catch(() => {
        // Fallback to DEFAULT_SITE_CONTENT if Firestore is unreachable or unseeded
      });
    return () => {
      active = false;
    };
  }, []);

  const handleChangeLanguage = useCallback((nextLang: SupportedLanguage) => {
    setLanguage(nextLang);
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage write restrictions
    }
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language;
    }
  }, [language]);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('mc_portfolio_theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('mc_portfolio_theme', 'light');
      }
      return next;
    });
  }, []);

  const navigateToSection = useCallback((sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectPackage = useCallback(
    (packageName: string, price: string) => {
      setPreselectedSubject(`${packageName} (${price})`);
      navigateToSection('contact');
    },
    [navigateToSection],
  );

  // Track active section while scrolling
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
    );

    SECTION_ORDER.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Global touch-edge horizontal gesture navigation between major portfolio sections
  const handleGlobalTouchStart = (e: React.TouchEvent) => {
    if (selectedProjectId || adminModal.open) return;
    const t = e.touches[0];
    if (t.clientX < 44 || t.clientX > window.innerWidth - 44) {
      gestureStart.current = { x: t.clientX, y: t.clientY };
    } else {
      gestureStart.current = null;
    }
  };

  const handleGlobalTouchEnd = (e: React.TouchEvent) => {
    if (!gestureStart.current) return;
    const t = e.changedTouches[0];
    const dir = detectSwipeDirection(
      gestureStart.current.x,
      gestureStart.current.y,
      t.clientX,
      t.clientY,
      55,
    );
    gestureStart.current = null;
    const currentIdx = SECTION_ORDER.indexOf(activeSection);
    if (dir === 'left' && currentIdx < SECTION_ORDER.length - 1) {
      navigateToSection(SECTION_ORDER[currentIdx + 1]);
    } else if (dir === 'right' && currentIdx > 0) {
      navigateToSection(SECTION_ORDER[currentIdx - 1]);
    }
  };

  const ui = UI_STRINGS[language];

  const displayContent = useMemo<SiteContent>(() => {
    if (language === 'en') return siteContent;
    const loc = LOCALIZED_SITE_CONTENT[language];
    return {
      ...loc,
      about: {
        ...loc.about,
        profile: {
          ...loc.about.profile,
          portraitImage: siteContent.about.profile.portraitImage || loc.about.profile.portraitImage,
        },
      },
      contactInfo: {
        ...loc.contactInfo,
        email: siteContent.contactInfo.email,
        discordHandle: siteContent.contactInfo.discordHandle,
        discordUrl: siteContent.contactInfo.discordUrl,
        githubUrl: siteContent.contactInfo.githubUrl,
        linkedinUrl: siteContent.contactInfo.linkedinUrl,
        maltUrl: siteContent.contactInfo.maltUrl,
      },
    };
  }, [language, siteContent]);

  const selectedProject = useMemo(
    () => displayContent.projects.find((p) => p.id === selectedProjectId) || null,
    [displayContent.projects, selectedProjectId],
  );

  return (
    <div
      onTouchStart={handleGlobalTouchStart}
      onTouchEnd={handleGlobalTouchEnd}
      className="min-h-screen bg-slate-50 text-slate-900 dark:bg-zinc-950 dark:text-zinc-100 transition-colors duration-200"
    >
      <Navbar
        site={displayContent.site}
        activeSection={activeSection}
        onNavigate={navigateToSection}
        ui={ui.nav}
      />

      <main>
        <HeroSection
          hero={displayContent.hero}
          isDark={isDark}
          isAdmin={isAdmin}
          language={language}
          languageLabel={ui.languageLabel}
          ui={ui.hero}
          onChangeLanguage={handleChangeLanguage}
          onToggleTheme={toggleTheme}
          onNavigate={navigateToSection}
          onOpenAdminStudio={() => setAdminModal({ open: true, tab: 'hero' })}
        />

        <MarqueeDivider items={displayContent.site.marqueeItems} />

        <AboutSection
          about={displayContent.about}
          heroRole={displayContent.hero.roleBadge}
          heroPitch={displayContent.hero.pitch}
          contactEmail={displayContent.contactInfo.email}
          discordHandle={displayContent.contactInfo.discordHandle}
          cvEducation={displayContent.cvEducation}
          cvExperiences={displayContent.cvExperiences}
          ui={ui.about}
        />

        <ServicesSection
          services={displayContent.services}
          isDark={isDark}
          careStrings={ui.servicesCare}
          onSelectPackage={handleSelectPackage}
        />

        <ProjectsSection
          projectsSection={displayContent.projectsSection}
          projects={displayContent.projects}
          isAdmin={isAdmin}
          ui={ui.projects}
          onSelectProject={(project) => setSelectedProjectId(project.id)}
          onOpenAdminProject={(projectId) =>
            setAdminModal({ open: true, tab: 'projects', projectId })
          }
        />

        <TestimonialsSection
          testimonialsSection={displayContent.testimonialsSection}
          testimonials={displayContent.testimonials}
        />

        <ContactSection
          brandName={displayContent.site.brandName}
          contactSection={displayContent.contactSection}
          contactInfo={displayContent.contactInfo}
          preselectedSubject={preselectedSubject}
          ui={ui.contact}
        />
      </main>

      <Footer
        site={displayContent.site}
        isAdmin={isAdmin}
        language={language}
        languageLabel={ui.languageLabel}
        ui={ui.footer}
        onChangeLanguage={handleChangeLanguage}
        onNavigate={navigateToSection}
        onOpenAdmin={() => setAdminModal({ open: true, tab: 'general' })}
      />

      <ProjectDemoLightbox
        project={selectedProject}
        isAdmin={isAdmin}
        ui={ui.lightbox}
        sandboxUi={ui.sandboxes}
        projectStrings={ui.projects}
        onClose={() => setSelectedProjectId(null)}
        onOpenAdminForProject={(projectId) => {
          setSelectedProjectId(null);
          setAdminModal({ open: true, tab: 'projects', projectId });
        }}
      />

      <AdminStudioModal
        isOpen={adminModal.open}
        initialTab={adminModal.tab}
        initialProjectId={adminModal.projectId}
        user={user}
        isAdmin={isAdmin}
        content={siteContent}
        onContentPublished={(next) => setSiteContent(next)}
        onClose={() => setAdminModal({ open: false })}
      />
    </div>
  );
}
