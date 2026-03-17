import { SidebarInset, SidebarProvider, SidebarTrigger } from '../ui/sidebar';
import { AppSidebar } from '../dash/app-sidebar';

interface Props {
  children: React.ReactNode;
  userRole: string;
}

//info: la idea principal es colocar aqui todos los provider
// que utilice la aplicacion del lado del cliente.
export const ProviderDashboard: React.FC<Props> = ({ userRole, children }) => {
  return (
    <SidebarProvider>
      {/* userRole={userRole} */}
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
          </div>
        </header>
        <section className="p-4 pt-0">{children}</section>
      </SidebarInset>
    </SidebarProvider>
  );
};
