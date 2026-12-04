import { Home, Chat, History, Images, Library, Projects, Scheduled, Settings, Shield, Logout, User, MoreHorizontal } from "lucide-react";

interface NavItem {
  title: string;
  href: string;
  icon: React.ComponentType<{ className?: string; size?: number }>;
  description?: string;
}

export function Sidebar() {
  const navItems: NavItem[] = [
    { title: "Home", href: "/", icon: Home, description: "Main dashboard" },
    { title: "Chat", href: "/chat", icon: Chat, description: "AI conversations" },
    { title: "History", href: "/history", icon: History, description: "Conversation archive" },
    { title: "Images", href: "/images", icon: Images, description: "Image gallery" },
    { title: "Library", href: "/library", icon: Library, description: "Saved content" },
    { title: "Projects", href: "/projects", icon: Projects, description: "Project workspaces" },
    { title: "Scheduled", href: "/scheduled", icon: Scheduled, description: "Future tasks" },
    { title: "Settings", href: "/settings", icon: Settings, description: "Account preferences" },
    { title: "Admin", href: "/admin", icon: Shield, description: "Admin panel" },
  ];

  return (
    <aside className="w-64 h-full bg-surface border-r border-border flex flex-col pt-6 select-none">
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path d="M12 5v.01M12 12h.01M12 19v.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path>
          </svg>
          <span className="font-medium text-primary">Nexus</span>
        </div>
      </div>

      <nav className="flex-1 px-2 pt-2 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.href}
            className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-surface-bright text-sm text-on-surface transition-colors data-[state=active]:bg-primary/10 data-[state=active]:text-primary fixed"
            href={item.href}
          >
            <span className="w-3 h-3">
              {item.icon({ className: "h-4 w-4", size: 20 } as any)}
            </span>
            <span className="truncate line-clamp-1">{item.title}</span>
            {item.description && (
              <span className="text-xs text-on-surface-variant capitalize-words">{item.description}</span>
            )}
          </button>
        ))}
      </nav>
    </aside>
  );
}