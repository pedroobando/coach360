import { AppSidebar } from '@/components';
import { BreadcrumbDash } from '@/components/dash/breadcrumb';
import { ModeToggle } from '@/components/theme/mode-toggle';

import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { Separator } from '@/components/ui/separator';
import { getServerSession } from '@/lib/get-session';
import { redirect } from 'next/navigation';

export default async function Layout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession();
  const user = session?.user;

  if (!user || user.role !== 'admin') redirect('/');

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="bg-background sticky top-0 flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <BreadcrumbDash />
          <div className="ml-auto">
            <ModeToggle />
          </div>
        </header>
        <section className="p-4">{children}</section>
      </SidebarInset>
    </SidebarProvider>
  );
}
