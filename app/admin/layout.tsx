import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { LogOut, LayoutDashboard, Link2, Plus } from "lucide-react";
import { signOut } from "next-auth/react";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession();

  if (!session?.user) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="flex">
        <aside className="w-64 glass-dark border-r border-border/50 h-screen sticky top-0">
          <div className="p-6 border-b border-border/30">
            <h1 className="text-xl font-semibold text-foreground">Admin</h1>
          </div>
          
          <nav className="p-4 space-y-2">
            <a
              href="/admin"
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-foreground hover:bg-secondary/50 transition-colors"
            >
              <LayoutDashboard className="w-5 h-5" />
              <span className="font-medium">Dashboard</span>
            </a>
            <a
              href="/admin/links"
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-foreground hover:bg-secondary/50 transition-colors"
            >
              <Link2 className="w-5 h-5" />
              <span className="font-medium">Invite Links</span>
            </a>
            <a
              href="/admin/links/new"
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-primary hover:bg-primary/10 transition-colors"
            >
              <Plus className="w-5 h-5" />
              <span className="font-medium">Add Link</span>
            </a>
          </nav>

          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border/30">
            <button
              onClick={() => signOut()}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Sign Out</span>
            </button>
          </div>
        </aside>

        <main className="flex-1 p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
