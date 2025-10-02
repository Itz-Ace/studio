import InstructorSidebar from "@/components/instructor-sidebar";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { PanelLeft } from "lucide-react";


export default function InstructorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
     <SidebarProvider>
      <div className="md:hidden flex items-center p-4 border-b">
         <Sheet>
            <SheetTrigger asChild>
              <Button size="icon" variant="outline">
                <PanelLeft className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 pt-8 w-64">
              <InstructorSidebar />
            </SheetContent>
          </Sheet>
      </div>
      <div className="flex">
        <div className="hidden md:block">
            <InstructorSidebar />
        </div>
        <main className="flex-1">
          <div className="p-4 sm:p-6 lg:p-8">{children}</div>
        </main>
      </div>
    </SidebarProvider>
  );
}
