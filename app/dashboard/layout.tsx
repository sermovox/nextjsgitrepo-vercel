import SideNav from '@/app/ui/dashboard/sidenav';
/*used chains:
nav-links.tsx mod is used in sidenav.tsx :
import NavLinks from '@/app/ui/dashboard/nav-links';
  sidenav.tsx is used by this dashboard layout.tsx:
    import SideNav from '@/app/ui/dashboard/sidenav';
     app/dashboard/layout.tsx > app/ui/dashboard/sidenav.tsx > app/ui/dashboard/nav-links.tsx
*/
 
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen flex-col md:flex-row md:overflow-hidden">
      <div className="w-full flex-none md:w-64">
        pippo
        <SideNav />
      </div>
      poppo
      <div className="flex-grow p-6 md:overflow-y-auto md:p-12">{children}</div>
    </div>
  );
}