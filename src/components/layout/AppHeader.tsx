import { Menu, User } from "lucide-react";

interface AppHeaderProps {
  onToggleSidebar?: () => void;
  institution?: string;
}

const AppHeader = ({ onToggleSidebar, institution = "Faculty of Engineering and Technology, Kattankulathur" }: AppHeaderProps) => {
  return (
    <header className="flex items-center justify-between bg-card border-b border-border px-4 py-2 shadow-sm">
      <div className="flex items-center gap-3">
        {onToggleSidebar && (
          <button onClick={onToggleSidebar} className="text-muted-foreground hover:text-foreground">
            <Menu size={20} />
          </button>
        )}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <span className="text-primary-foreground text-xs font-bold">S</span>
            </div>
            <span className="font-semibold text-foreground text-sm">SRM</span>
          </div>
          <span className="text-xs text-muted-foreground hidden sm:inline">Student Portal</span>
        </div>
        <span className="text-primary font-medium text-sm ml-4 hidden md:inline">{institution}</span>
      </div>
      <div className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
        <User size={18} className="text-muted-foreground" />
      </div>
    </header>
  );
};

export default AppHeader;
