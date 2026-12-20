import React, { useCallback, useEffect, useRef, useState } from 'react';
import NavBar from '@/components/NavBar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ExperienceSection from '@/components/ExperienceSection';
import ProjectsSection from '@/components/ProjectsSection';
import SkillsSection from '@/components/SkillsSection';
import AchievementSection from '@/components/AchievementSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import CommandPalette from '@/components/CommandPalette';
import ResumeModal from '@/components/ResumeModal';
import LoadingScreen from '@/components/gta/LoadingScreen';
import GameHud from '@/components/gta/GameHud';
import PauseMenu from '@/components/gta/PauseMenu';
import WeaponWheel from '@/components/gta/WeaponWheel';
import MissionOverlay, { type MissionBannerPayload } from '@/components/gta/MissionOverlay';
import { useToast } from '@/hooks/use-toast';
import {
  GTA_HUD,
  GTA_SECTION_BY_ID,
  GTA_SECTIONS,
  GTA_TIMING,
  WANTED_BONUS_SECTIONS,
} from '@/data/gtaConfig';
import { PROFILE } from '@/data/portfolioData';
import { isSoundEnabled, playGtaSound, setSoundEnabled } from '@/lib/gtaSound';

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false;
  }
  const tag = target.tagName.toLowerCase();
  return tag === 'input' || tag === 'textarea' || tag === 'select' || target.isContentEditable;
}

const Home: React.FC = () => {
  // Always show the GTA-style loading screen on initial visit & page refresh
  const [loadingVisible, setLoadingVisible] = useState<boolean>(true);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [visitedSections, setVisitedSections] = useState<Set<string>>(() => new Set(['hero']));
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [pauseMenuOpen, setPauseMenuOpen] = useState(false);
  const [pauseMenuMode, setPauseMenuMode] = useState<'start' | 'pause'>('start');
  const [weaponWheelOpen, setWeaponWheelOpen] = useState(false);
  const [wheelSelectedId, setWheelSelectedId] = useState<string>('hero');
  const wheelSelectedIdRef = useRef<string>('hero');
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [soundEnabled, setSoundState] = useState<boolean>(isSoundEnabled);
  const [banner, setBanner] = useState<MissionBannerPayload | null>(null);
  const bannerTimerRef = useRef<number | null>(null);
  const bannerIdRef = useRef(0);
  const { toast } = useToast();

  const toggleSound = useCallback(() => {
    setSoundState((prev) => {
      const next = !prev;
      setSoundEnabled(next);
      if (next) {
        playGtaSound('click');
      }
      return next;
    });
  }, []);

  const showBanner = useCallback(
    (payload: Omit<MissionBannerPayload, 'id'>, durationMs: number) => {
      if (bannerTimerRef.current !== null) {
        window.clearTimeout(bannerTimerRef.current);
      }
      bannerIdRef.current += 1;
      setBanner({ ...payload, id: bannerIdRef.current });
      bannerTimerRef.current = window.setTimeout(() => {
        setBanner(null);
      }, durationMs);
    },
    [],
  );

  const handleDismissLoader = useCallback(() => {
    setLoadingVisible(false);
    setPauseMenuMode('start');
    setPauseMenuOpen(true);
  }, []);

  const navigateToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      window.scrollTo({
        top: Math.max(0, element.offsetTop - GTA_TIMING.headerOffsetPx),
        behavior: 'smooth',
      });
    }
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      toast({
        title: 'Email copied to clipboard',
        description: PROFILE.email,
      });
    } catch {
      toast({
        title: 'Email',
        description: PROFILE.email,
      });
    }
  }, [toast]);

  const handleMissionPassed = useCallback(
    (title: string, rewardText: string, bannerTitle = 'Mission Passed!') => {
      showBanner(
        {
          title: bannerTitle,
          subtitle: title,
          rewardText,
          variant: 'passed',
        },
        GTA_TIMING.missionBannerDurationMs,
      );
    },
    [showBanner],
  );

  const updateWheelSelection = useCallback((sectionId: string) => {
    wheelSelectedIdRef.current = sectionId;
    setWheelSelectedId(sectionId);
  }, []);

  const confirmWheelSelection = useCallback(
    (sectionId: string) => {
      setWeaponWheelOpen(false);
      navigateToSection(sectionId);
    },
    [navigateToSection],
  );

  const handleMessageSent = useCallback(() => {
    showBanner(
      {
        title: 'Mission Passed!',
        subtitle: 'Respect +',
        rewardText: 'MESSAGE SENT · +$50,000',
        variant: 'respect',
      },
      GTA_TIMING.respectBannerDurationMs,
    );
  }, [showBanner]);

  // Calculate total cash & slight wanted-level bonus when missions/trophies are viewed
  const targetCash = Array.from(visitedSections).reduce<number>((sum, id) => {
    return sum + (GTA_SECTION_BY_ID[id]?.rewardCash ?? 0);
  }, GTA_HUD.startingCash);

  const wantedBonus = WANTED_BONUS_SECTIONS.some((id) => visitedSections.has(id)) ? 1 : 0;

  // Scroll progress tracking for Health/Armor & Wanted Level stars
  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const pct = (window.scrollY / docHeight) * GTA_HUD.fullPercent;
      setScrollProgress(Math.min(GTA_HUD.fullPercent, Math.max(0, pct)));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Section observer for Minimap, NavBar highlight & cash rewards
  useEffect(() => {
    const elements = GTA_SECTIONS.map((section) => document.getElementById(section.id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.find((entry) => entry.isIntersecting);
        if (visibleEntry) {
          const nextId = visibleEntry.target.id;
          setActiveSection(nextId);
          setVisitedSections((prev) => {
            if (prev.has(nextId)) {
              return prev;
            }
            const next = new Set(prev);
            next.add(nextId);
            if (!loadingVisible) {
              playGtaSound('cash');
            }
            return next;
          });
        }
      },
      { rootMargin: GTA_HUD.scrollObserverRootMargin },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [loadingVisible]);

  // Global GTA keyboard controls: ESC (pause menu), Hold TAB (weapon wheel), Arrow/WASD section cruise
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (loadingVisible || typeof event.key !== 'string') {
        return;
      }

      const key = event.key.toLowerCase();

      if (key === 'escape') {
        if (weaponWheelOpen) {
          setWeaponWheelOpen(false);
          return;
        }
        if (commandPaletteOpen || resumeModalOpen) {
          return;
        }
        event.preventDefault();
        playGtaSound('click');
        setPauseMenuMode('pause');
        setPauseMenuOpen((prev) => !prev);
        return;
      }

      if (isEditableElement(event.target)) {
        return;
      }

      if (key === 'tab' && !pauseMenuOpen && !commandPaletteOpen && !resumeModalOpen) {
        event.preventDefault();
        if (!event.repeat) {
          playGtaSound('wheel');
          updateWheelSelection(activeSection);
          setWeaponWheelOpen(true);
        }
        return;
      }

      if (weaponWheelOpen) {
        const currentWheelIdx = GTA_SECTIONS.findIndex(
          (s) => s.id === wheelSelectedIdRef.current,
        );
        const hotkeyMatch = GTA_SECTIONS.find((s) => s.hotkey === key);
        if (hotkeyMatch) {
          event.preventDefault();
          playGtaSound('click');
          confirmWheelSelection(hotkeyMatch.id);
          return;
        }
        if (key === 'arrowright' || key === 'arrowdown' || key === 'd' || key === 's') {
          event.preventDefault();
          const next = GTA_SECTIONS[(currentWheelIdx + 1) % GTA_SECTIONS.length];
          updateWheelSelection(next.id);
          playGtaSound('hover');
          return;
        }
        if (key === 'arrowleft' || key === 'arrowup' || key === 'a' || key === 'w') {
          event.preventDefault();
          const prev =
            GTA_SECTIONS[(currentWheelIdx - 1 + GTA_SECTIONS.length) % GTA_SECTIONS.length];
          updateWheelSelection(prev.id);
          playGtaSound('hover');
          return;
        }
        if (key === 'enter') {
          event.preventDefault();
          playGtaSound('click');
          confirmWheelSelection(wheelSelectedIdRef.current);
          return;
        }
        return;
      }

      if (pauseMenuOpen || commandPaletteOpen || resumeModalOpen) {
        return;
      }

      const currentIdx = GTA_SECTIONS.findIndex((s) => s.id === activeSection);
      if (key === 'arrowright' || key === 'd') {
        const nextSection = GTA_SECTIONS[Math.min(GTA_SECTIONS.length - 1, currentIdx + 1)];
        if (nextSection && nextSection.id !== activeSection) {
          event.preventDefault();
          playGtaSound('hover');
          navigateToSection(nextSection.id);
        }
      } else if (key === 'arrowleft' || key === 'a') {
        const prevSection = GTA_SECTIONS[Math.max(0, currentIdx - 1)];
        if (prevSection && prevSection.id !== activeSection) {
          event.preventDefault();
          playGtaSound('hover');
          navigateToSection(prevSection.id);
        }
      }
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      if (typeof event.key !== 'string') {
        return;
      }
      if (event.key.toLowerCase() === 'tab' && weaponWheelOpen) {
        event.preventDefault();
        const targetId = wheelSelectedIdRef.current;
        setWeaponWheelOpen(false);
        if (targetId) {
          playGtaSound('click');
          navigateToSection(targetId);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [
    loadingVisible,
    activeSection,
    pauseMenuOpen,
    weaponWheelOpen,
    commandPaletteOpen,
    resumeModalOpen,
    navigateToSection,
    updateWheelSelection,
    confirmWheelSelection,
  ]);

  useEffect(() => {
    return () => {
      if (bannerTimerRef.current !== null) {
        window.clearTimeout(bannerTimerRef.current);
      }
    };
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-vice-asphalt text-white">
      <LoadingScreen
        visible={loadingVisible}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
        onStart={handleDismissLoader}
      />

      <NavBar
        activeSection={activeSection}
        onNavigate={navigateToSection}
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        onOpenPauseMenu={() => {
          setPauseMenuMode('pause');
          setPauseMenuOpen(true);
        }}
        onOpenResume={() => setResumeModalOpen(true)}
      />

      <GameHud
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        targetCash={targetCash}
        wantedBonus={wantedBonus}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
        onOpenWheel={() => {
          playGtaSound('wheel');
          updateWheelSelection(activeSection);
          setWeaponWheelOpen(true);
        }}
        onNavigate={navigateToSection}
      />

      <main>
        <HeroSection
          onNavigate={navigateToSection}
          onOpenResume={() => setResumeModalOpen(true)}
          onCopyEmail={handleCopyEmail}
        />
        <AboutSection onOpenResume={() => setResumeModalOpen(true)} />
        <ExperienceSection />
        <ProjectsSection onMissionPassed={handleMissionPassed} />
        <SkillsSection />
        <AchievementSection />
        <ContactSection onMessageSent={handleMessageSent} />
      </main>

      <Footer
        onNavigate={navigateToSection}
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
      />

      <PauseMenu
        open={pauseMenuOpen}
        mode={pauseMenuMode}
        activeSection={activeSection}
        soundEnabled={soundEnabled}
        onClose={() => setPauseMenuOpen(false)}
        onNavigate={navigateToSection}
        onOpenResume={() => setResumeModalOpen(true)}
        onCopyEmail={handleCopyEmail}
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        onToggleSound={toggleSound}
      />

      <WeaponWheel
        open={weaponWheelOpen}
        selectedId={wheelSelectedId}
        onSelectChange={updateWheelSelection}
        onConfirm={confirmWheelSelection}
        onClose={() => setWeaponWheelOpen(false)}
      />

      <MissionOverlay banner={banner} />

      <CommandPalette
        open={commandPaletteOpen}
        onOpenChange={setCommandPaletteOpen}
        onNavigate={navigateToSection}
        onOpenResume={() => setResumeModalOpen(true)}
        onCopyEmail={handleCopyEmail}
      />

      <ResumeModal open={resumeModalOpen} onOpenChange={setResumeModalOpen} />
    </div>
  );
};

export default Home;
