import { Home, Chat, Library, Settings, Shield } from "lucide-react";

export function BottomBar() {
  const navItems = [
    { title: "Home", icon: Home, href: "/" },
    { title: "Chat", icon: Chat, href: "/chat" },
    { title: "Library", icon: Library, href: "/library" },
    { title: "Settings", icon: Settings, href: "/settings" },
  ];

  return (
    <nav className="border-t border-border fixed bottom-0 left-0 right-0 bg-surface px-4 py-3 select-none">
      <div className="flex items-center justify-between max-w-4xl mx-auto">
        {navItems.map((item) => (
          <button
            key={item.href}
            className="flex-1 px-3 py-1.5 rounded-md hover:bg-surface-bright text-sm text-on-surface transition-colors"
            href={item.href}
          >
            <span className="w-3 h-3">
              {item.icon({ className: "h-4 w-4", size: 20 } as any)}
            </span>
            <span className="truncate line-clamp-1 ml-1">{item.title}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}