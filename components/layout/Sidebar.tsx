"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Home, FileText, Settings } from "lucide-react";

export function Sidebar() {
   const [isCollapsed, setIsCollapsed] = useState(false);

   return (
      <aside
         className={`hidden h-screen flex-col border-r bg-background transition-all duration-300 md:flex ${
            isCollapsed ? "w-16" : "w-64"
         }`}
      >
         <div className="p-4 flex items-center justify-between">
            {!isCollapsed && <h1 className="text-2xl font-bold">CodeKeep</h1>}
            <Button variant="ghost" size="sm" onClick={() => setIsCollapsed(!isCollapsed)} className="ml-auto">
               {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
            </Button>
         </div>
         <nav className="mt-8 flex flex-col space-y-2 px-2">
            <Link href="/dashboard">
               <Button variant="ghost" className={`justify-start w-full ${isCollapsed ? "px-3" : ""}`}>
                  <Home size={16} className="mr-2" />
                  {!isCollapsed && "Dashboard"}
               </Button>
            </Link>
            <Link href="/snippets">
               <Button variant="ghost" className={`justify-start w-full ${isCollapsed ? "px-3" : ""}`}>
                  <FileText size={16} className="mr-2" />
                  {!isCollapsed && "All Snippets"}
               </Button>
            </Link>
            <Link href="/settings">
               <Button variant="ghost" className={`justify-start w-full ${isCollapsed ? "px-3" : ""}`}>
                  <Settings size={16} className="mr-2" />
                  {!isCollapsed && "Settings"}
               </Button>
            </Link>
         </nav>
      </aside>
   );
}
