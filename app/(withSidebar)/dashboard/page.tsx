import { AddSnippetDialog } from "@/components/AddSnippetDialog";
import { CodeExplainer } from "@/components/CodeExplainer";
import { CodeBlock } from "@/components/CodeBlock";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, Tag, TrendingUp, Zap } from "lucide-react";

// Mock data for demonstration
const mockSnippets = [
   {
      id: 1,
      title: "React useEffect Hook",
      description: "Basic useEffect example for side effects",
      code: "useEffect(() => {\n  // effect\n  return () => {\n    // cleanup\n  };\n}, [dependencies]);",
      language: "javascript",
      tags: ["react", "hooks"],
      createdAt: new Date("2024-11-01"),
   },
   {
      id: 2,
      title: "Python List Comprehension",
      description: "Efficient way to create lists",
      code: "squares = [x**2 for x in range(10)]",
      language: "python",
      tags: ["python", "list"],
      createdAt: new Date("2024-11-02"),
   },
   {
      id: 3,
      title: "CSS Flexbox Center",
      description: "Center content with flexbox",
      code: ".container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}",
      language: "css",
      tags: ["css", "flexbox"],
      createdAt: new Date("2024-11-03"),
   },
];

const mostUsedTags = ["react", "javascript", "python", "css"];

export default function Dashboard() {
   const totalSnippets = mockSnippets.length;

   return (
      <div className="p-8 space-y-8">
         <div className="flex items-center justify-between">
            <h2 className="text-3xl font-bold">Dashboard</h2>
            <AddSnippetDialog />
         </div>

         {/* Stats Cards */}
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="relative overflow-hidden">
               <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                     <FileText className="h-4 w-4 text-primary" />
                     Total Snippets
                  </CardTitle>
               </CardHeader>
               <CardContent>
                  <div className="text-3xl font-bold">{totalSnippets}</div>
                  <p className="text-xs text-muted-foreground mt-1">+2 from last week</p>
               </CardContent>
               <div className="absolute top-0 right-0 w-16 h-16 bg-primary/5 rounded-full blur-xl" />
            </Card>

            <Card className="relative overflow-hidden">
               <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                     <Tag className="h-4 w-4 text-green-500" />
                     Active Tags
                  </CardTitle>
               </CardHeader>
               <CardContent>
                  <div className="text-3xl font-bold">{mostUsedTags.length}</div>
                  <div className="flex flex-wrap gap-1 mt-2">
                     {mostUsedTags.slice(0, 3).map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                           {tag}
                        </Badge>
                     ))}
                  </div>
               </CardContent>
               <div className="absolute top-0 right-0 w-16 h-16 bg-green-500/5 rounded-full blur-xl" />
            </Card>

            <Card className="relative overflow-hidden">
               <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                     <TrendingUp className="h-4 w-4 text-blue-500" />
                     This Week
                  </CardTitle>
               </CardHeader>
               <CardContent>
                  <div className="text-3xl font-bold">5</div>
                  <p className="text-xs text-muted-foreground mt-1">Snippets added</p>
               </CardContent>
               <div className="absolute top-0 right-0 w-16 h-16 bg-blue-500/5 rounded-full blur-xl" />
            </Card>

            <Card className="relative overflow-hidden">
               <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                     <Zap className="h-4 w-4 text-yellow-500" />
                     Quick Actions
                  </CardTitle>
               </CardHeader>
               <CardContent>
                  <AddSnippetDialog />
               </CardContent>
               <div className="absolute top-0 right-0 w-16 h-16 bg-yellow-500/5 rounded-full blur-xl" />
            </Card>
         </div>

         {/* Recent Snippets */}
         <Card>
            <CardHeader>
               <CardTitle>Recent Snippets</CardTitle>
            </CardHeader>
            <CardContent>
               <div className="space-y-4">
                  {mockSnippets.slice(0, 3).map((snippet) => (
                     <div key={snippet.id} className="border rounded-lg p-4">
                        <div className="flex items-start justify-between">
                           <div className="flex-1">
                              <h3 className="font-semibold">{snippet.title}</h3>
                              <p className="text-sm text-muted-foreground mt-1">{snippet.description}</p>
                              <div className="flex flex-wrap gap-1 mt-2">
                                 {snippet.tags.map((tag) => (
                                    <Badge key={tag} variant="outline" className="text-xs">
                                       {tag}
                                    </Badge>
                                 ))}
                              </div>
                           </div>
                           <Badge variant="secondary" className="ml-2">
                              {snippet.language}
                           </Badge>
                        </div>
                        <CodeBlock code={snippet.code} language={snippet.language} className="mt-3" />
                     </div>
                  ))}
               </div>
            </CardContent>
         </Card>

         <CodeExplainer />
      </div>
   );
}
