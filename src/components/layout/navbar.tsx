import { MobileSidebar } from "./mobile-sidebar";
import { Breadcrumb } from "./breadcrumb";
import { NotificationMenu } from "./notification-menu";
import { ThemeToggle } from "./theme-toggle";
import { UserMenu } from "./user-menu";
import { Separator } from "@/components/ui/separator";

export function Navbar() {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
      <MobileSidebar />
      <Separator orientation="vertical" className="hidden h-6 lg:block" />
      <div className="flex-1">
        <Breadcrumb />
      </div>
      <div className="flex items-center gap-1.5">
        <NotificationMenu />
        <ThemeToggle />
        <Separator orientation="vertical" className="mx-1 h-6" />
        <UserMenu />
      </div>
    </header>
  );
}
