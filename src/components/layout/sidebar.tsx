import { SidebarNav } from "./sidebar-nav";

export function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r bg-sidebar text-sidebar-foreground lg:block">
      <div className="fixed inset-y-0 left-0 z-30 w-64">
        <SidebarNav />
      </div>
    </aside>
  );
}
