import React, { useEffect } from 'react';
import {
  Copy,
  ExternalLink,
  FileText,
  FolderGit2,
  Hash,
  Mail,
} from 'lucide-react';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '@/components/ui/command';
import { NAV_ITEMS, PROFILE, PROJECTS } from '@/data/portfolioData';
import { playGtaSound } from '@/lib/gtaSound';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNavigate: (sectionId: string) => void;
  onOpenResume: () => void;
  onCopyEmail: () => void;
}

const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onOpenChange,
  onNavigate,
  onOpenResume,
  onCopyEmail,
}) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (typeof event.key !== 'string') {
        return;
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        playGtaSound('click');
        onOpenChange(!open);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onOpenChange]);

  const runAction = (action: () => void) => {
    playGtaSound('click');
    onOpenChange(false);
    action();
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Jump to mission, section, or quick action..." />
      <CommandList>
        <CommandEmpty>No matching commands found.</CommandEmpty>

        <CommandGroup heading="Map Navigation">
          {NAV_ITEMS.map((item) => (
            <CommandItem
              key={item.id}
              onSelect={() => runAction(() => onNavigate(item.id))}
            >
              <Hash className="mr-2 h-4 w-4 text-vice-pink" />
              <span>Go to {item.label}</span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Quick Actions">
          <CommandItem onSelect={() => runAction(onOpenResume)}>
            <FileText className="mr-2 h-4 w-4 text-vice-gold" />
            <span>Preview &amp; Download Resume</span>
            <CommandShortcut>PDF</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => runAction(onCopyEmail)}>
            <Copy className="mr-2 h-4 w-4 text-vice-cyan" />
            <span>Copy Email Address</span>
            <CommandShortcut>{PROFILE.email}</CommandShortcut>
          </CommandItem>
          <CommandItem
            onSelect={() =>
              runAction(() => window.open(PROFILE.socials.github, '_blank', 'noopener,noreferrer'))
            }
          >
            <FolderGit2 className="mr-2 h-4 w-4 text-vice-orange" />
            <span>Open GitHub Profile</span>
          </CommandItem>
          <CommandItem
            onSelect={() =>
              runAction(() => window.open(`mailto:${PROFILE.email}`, '_self'))
            }
          >
            <Mail className="mr-2 h-4 w-4 text-vice-green" />
            <span>Compose Email</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Missions (Projects)">
          {PROJECTS.filter((project) => project.demoUrl).map((project) => (
            <CommandItem
              key={project.id}
              onSelect={() =>
                runAction(() => window.open(project.demoUrl, '_blank', 'noopener,noreferrer'))
              }
            >
              <ExternalLink className="mr-2 h-4 w-4 text-vice-pink" />
              <span>{project.title}</span>
              <CommandShortcut>{project.category}</CommandShortcut>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
};

export default CommandPalette;
