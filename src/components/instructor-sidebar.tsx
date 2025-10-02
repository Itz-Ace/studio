"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BookOpen,
  LayoutGrid,
  BarChart3,
  User,
  PanelLeft,
  LogOut,
} from "lucide-react";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import { AppLogo } from "@/components/app-logo";
import { Button } from "./ui/button";
import { useAuth } from "@/firebase/client-provider";
import { useUser } from "@/firebase/auth/use-user";

const menuItems = [
  { href: "/instructor/dashboard", label: "Dashboard", icon: LayoutGrid },
  { href: "/instructor/classes", label: "Classes", icon: BookOpen },
  { href: "/instructor/analytics", label: "Analytics", icon: BarChart3 },
];

export default function InstructorSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { state, toggleSidebar } = useSidebar();
  const auth = useAuth();
  const { profile } = useUser();

  const handleLogout = async () => {
    if (auth) {
      await auth.signOut();
      router.push("/login");
    }
  };

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <AppLogo className="text-primary h-6 w-6" />
          <span className="font-headline text-lg">AttendNow Pro</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(item.href)}
                tooltip={item.label}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
             <SidebarMenuButton asChild tooltip={profile?.name || "Profile"}>
                <Link href="#">
                    <User />
                    <span>{profile?.name || "Loading..."}</span>
                </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
           <SidebarMenuItem>
            <SidebarMenuButton onClick={handleLogout} tooltip="Logout">
              <LogOut />
              <span>Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
         {state === "collapsed" && (
          <Button variant="ghost" size="icon" onClick={toggleSidebar}>
            <PanelLeft />
          </Button>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}