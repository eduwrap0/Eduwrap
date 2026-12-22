"use client";

import { usePathname } from "next/navigation";
import { FixedContacts } from "@/components/FixedContacts";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { NavigationLoader } from "@/components/NavigationLoader";
import { ScrollToTop } from "@/components/ScrollToTop";
import { courseBySlug } from "@/content/courses";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const courseSlug = pathname.startsWith("/courses/") ? pathname.slice("/courses/".length) : "";
  const currentCourse = courseSlug ? courseBySlug(courseSlug) : undefined;
  const isApplicationPage = pathname === "/login" || pathname.startsWith("/admin/") || pathname.startsWith("/editor/") || pathname.startsWith("/faculty/") || pathname.startsWith("/student/");

  if (isApplicationPage) return <><NavigationLoader />{children}</>;
  return (
    <>
      <NavigationLoader />
      <Header />
      {children}
      <Footer description={currentCourse ? `${currentCourse.cardTitle} courses in Zirakpur with practical training, real projects and job support.` : undefined} />
      <FixedContacts />
      <ScrollToTop />
    </>
  );
}
