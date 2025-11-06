import { Sidebar } from "@/components/layout/Sidebar";
import { AiChat } from "@/components/AiChat";

export default function WithSidebarLayout({ children }: { children: React.ReactNode }) {
   return (
      <div className="flex">
         <Sidebar />
         <main className="flex-1 h-screen overflow-y-auto">
            {children}
            <AiChat />
         </main>
      </div>
   );
}
