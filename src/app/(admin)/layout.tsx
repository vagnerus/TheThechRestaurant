'use client';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import type { Restaurant } from '@/types';
import { SidebarProvider } from "@/components/ui/sidebar";
import { SidebarNav } from "@/components/layout/sidebar-nav";
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

function AdminLayoutContent({ children }: { children: React.ReactNode }) {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const pathname = usePathname();

  const restaurantsQuery = useMemoFirebase(
    () => (user ? query(collection(firestore, 'restaurants'), where('ownerId', '==', user.uid)) : null),
    [firestore, user]
  );
  const { data: restaurants, isLoading: isLoadingRestaurants } = useCollection<Restaurant>(restaurantsQuery);
  const restaurant = restaurants?.[0];

  const isLoading = isUserLoading || isLoadingRestaurants;

  useEffect(() => {
    if (!isLoading && user && !restaurant && pathname !== '/welcome') {
      router.push('/welcome');
    }
  }, [isLoading, user, restaurant, pathname, router]);

  if (isLoading) {
    return (
        <div className="flex min-h-screen">
            <SidebarNav />
            <main className="flex-1 p-8">
                <Skeleton className="h-full w-full" />
            </main>
        </div>
    );
  }
  
  if (!restaurant && pathname !== '/welcome') {
      return (
         <div className="flex min-h-screen items-center justify-center">
            <p>Redirecionando...</p>
         </div>
      );
  }


  return (
    <>
      <SidebarNav />
      <main className="flex-1 flex flex-col bg-secondary/50">
        {children}
      </main>
    </>
  );
}


export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <AdminLayoutContent>{children}</AdminLayoutContent>
      </div>
    </SidebarProvider>
  );
}
