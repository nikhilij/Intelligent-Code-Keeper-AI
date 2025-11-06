"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { MessageCircle, X, Send } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function AiChat() {
   const [isOpen, setIsOpen] = useState(false);

   return (
      <>
         {!isOpen && (
            <Button className="fixed bottom-8 right-8 h-16 w-16 rounded-full shadow-lg" onClick={() => setIsOpen(true)}>
               <MessageCircle size={32} />
            </Button>
         )}

         {isOpen && (
            <Card className="fixed bottom-8 right-28 w-80 h-96 shadow-lg rounded-lg flex flex-col transition-all duration-300">
               <CardHeader className="flex items-center justify-between">
                  <CardTitle>Ask AI</CardTitle>
                  <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                     <X className="h-4 w-4" />
                  </Button>
               </CardHeader>
               <CardContent className="flex-1 overflow-y-auto">
                  {/* Chat messages will go here */}
                  <div className="text-center text-muted-foreground">Ask me anything about your code...</div>
               </CardContent>
               <div className="p-4 border-t">
                  <div className="relative">
                     <Input
                        placeholder="Type a message..."
                        className="pr-12"
                        // value={input}
                        // onChange={(e) => setInput(e.target.value)}
                     />
                     <Button
                        variant="ghost"
                        size="icon"
                        className="absolute top-1/2 right-1 -translate-y-1/2"
                        // onClick={handleSend}
                     >
                        <Send className="h-4 w-4" />
                     </Button>
                  </div>
               </div>
            </Card>
         )}
      </>
   );
}
