'use client';// turning the server comp into a client comp,see: https://nextjs.org/learn/dashboard-app/navigating-between-pages
/*used chains:
this mod is used by sidenav.tsx :
import NavLinks from '@/app/ui/dashboard/nav-links';
  sidenav.tsx is used by dashboard layout.tsx:
    import SideNav from '@/app/ui/dashboard/sidenav';

  app/dashboard/layout.tsx > app/ui/dashboard/sidenav.tsx > app/ui/dashboard/nav-links.tsx
*/
import {
  UserGroupIcon,
  HomeIcon,
  DocumentDuplicateIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';// substituting <a>
import { usePathname } from 'next/navigation';// a is a React hook , need the component be a client comp. see: https://nextjs.org/learn/dashboard-app/navigating-between-pages

// use the clsx library introduced in the chapter on CSS styling to conditionally apply class names when the link is active
//  look inside the /app/ui folder, you'll see a file called :
//    global.css:
//    - that is imported on app/layout.tsx :
//          import '@/app/ui/global.css';// added in chapter 2
//    - and contain ref to tailwind directives :
//      @tailwind base; ...............

import clsx from 'clsx';

// Map of links to display in the side navigation.
// Depending on the size of the application, this would be stored in a database.
const links = [
  { name: 'Home', href: '/dashboard', icon: HomeIcon },
  {
    name: 'Invoices',
    href: '/dashboard/invoices',
    icon: DocumentDuplicateIcon,
  },
  { name: 'Customers', href: '/dashboard/customers', icon: UserGroupIcon },
];

export default function NavLinks() {
  const pathname = usePathname();
    return (
    <>
      {links.map((link) => {
        const LinkIcon = link.icon;
        return (
          <Link
            key={link.name}
            href={link.href}
            className={clsx(
              'flex h-[48px] grow items-center justify-center gap-2 rounded-md bg-gray-50 p-3 text-sm font-medium hover:bg-sky-100 hover:text-blue-600 md:flex-none md:justify-start md:p-2 md:px-3',
              {
                'bg-sky-100 text-blue-600': pathname === link.href,
              },
            )}
>
            <LinkIcon className="w-6" />
            <p className="hidden md:block">{link.name}</p>
          </Link>
        );
      })}
    </>
  );
}
