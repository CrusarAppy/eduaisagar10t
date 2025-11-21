import type { Metadata } from 'next';
import { cn } from '@/lib/utils';
import { ClientProviders } from '@/components/providers/client-providers';
import './globals.css';
import { Sidebar, SidebarContent, SidebarGroup, SidebarInset, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import Link from 'next/link';
import { Book, ClipboardList, FileQuestion, GraduationCap, History, CalendarDays, Home } from 'lucide-react';

export const metadata: Metadata = {
  title: 'EduAI',
  description: 'An AI-powered School Assistant Chatbot',
};

const features = [
  {
    title: 'Home',
    icon: <Home />,
    href: '/home',
  },
  {
    title: 'AI Notes Generator',
    icon: <Book />,
    href: '/ai-notes-generator',
  },
  {
    title: 'Chapter Summary',
    icon: <ClipboardList />,
    href: '/chapter-summary',
  },
  {
    title: 'Practice Questions',
    icon: <FileQuestion />,
    href: '/practice-questions',
  },
  {
    title: 'AI Answer Checker',
    icon: <GraduationCap />,
    href: '/ai-answer-checker',
  },
  {
    title: 'Daily Study Schedule',
    icon: <CalendarDays />,
    href: '/study-schedule',
  },
  {
    title: 'Saved Notes / History',
    icon: <History />,
    href: '/history',
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&family=Source+Code+Pro:wght@400;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={cn('font-body antialiased')}>
        <ClientProviders>
          <SidebarProvider>
            <Sidebar>
              <SidebarContent>
                <SidebarGroup>
                  <div className="flex items-center gap-2 p-2">
                    <GraduationCap className="h-6 w-6 text-primary" />
                    <h1 className="text-xl font-bold text-primary font-headline">
                      EduAI
                    </h1>
                  </div>
                  <SidebarMenu>
                    {features.map((feature) => (
                      <SidebarMenuItem key={feature.title}>
                        <SidebarMenuButton asChild>
                          <Link href={feature.href}>
                            {feature.icon}
                            <span>{feature.title}</span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroup>
              </SidebarContent>
            </Sidebar>
            <SidebarInset>
              <header className="sticky top-0 z-10 flex h-14 items-center justify-start border-b bg-background px-4 md:px-6">
                 <SidebarTrigger className="md:hidden" />
              </header>
              <main className="flex-1 p-4 md:p-8">
                {children}
              </main>
            </SidebarInset>
          </SidebarProvider>
        </ClientProviders>
      </body>
    </html>
  );
}
