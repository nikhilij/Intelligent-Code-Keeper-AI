"use client";

import { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CodeBlockProps {
   code: string;
   language: string;
   className?: string;
}

export function CodeBlock({ code, language, className = "" }: CodeBlockProps) {
   const [isCopied, setIsCopied] = useState(false);

   const handleCopy = () => {
      navigator.clipboard.writeText(code);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
   };

   return (
      <div className={`relative rounded-md overflow-hidden ${className}`}>
         <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-7 w-7" onClick={handleCopy}>
            {isCopied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
         </Button>
         <SyntaxHighlighter
            language={language}
            style={oneDark}
            customStyle={{
               margin: 0,
               padding: "1rem",
               fontSize: "0.875rem",
               lineHeight: "1.5",
            }}
            showLineNumbers={false}
         >
            {code}
         </SyntaxHighlighter>
      </div>
   );
}
