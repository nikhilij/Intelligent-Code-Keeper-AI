"use client";

import { useState } from "react";
import { AddSnippetDialog } from "@/components/AddSnippetDialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
   DropdownMenu,
   DropdownMenuContent,
   DropdownMenuItem,
   DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
   AlertDialog,
   AlertDialogAction,
   AlertDialogCancel,
   AlertDialogContent,
   AlertDialogDescription,
   AlertDialogFooter,
   AlertDialogHeader,
   AlertDialogTitle,
   AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

// Mock data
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
   {
      id: 4,
      title: "TypeScript Interface",
      description: "Defining interfaces in TypeScript",
      code: "interface User {\n  id: number;\n  name: string;\n  email: string;\n}",
      language: "typescript",
      tags: ["typescript", "interface"],
      createdAt: new Date("2024-11-04"),
   },
];

export default function SnippetsPage() {
   const [searchTerm, setSearchTerm] = useState("");
   const [selectedTag, setSelectedTag] = useState("");
   const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
   const [snippetToDelete, setSnippetToDelete] = useState<number | null>(null);

   // Get all unique tags
   const allTags = Array.from(new Set(mockSnippets.flatMap((snippet) => snippet.tags)));

   const handleDelete = (id: number) => {
      // In a real app, delete from database
      console.log("Deleting snippet:", id);
      setDeleteDialogOpen(false);
      setSnippetToDelete(null);
      // For demo, you could filter out the snippet from mockSnippets
   };

   // Filter snippets based on search and tag
   const filteredSnippets = mockSnippets.filter((snippet) => {
      const matchesSearch =
         snippet.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
         snippet.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
         snippet.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesTag = selectedTag === "" || snippet.tags.includes(selectedTag);

      return matchesSearch && matchesTag;
   });

   return (
      <div className=" p-8 space-y-6">
         <div className="flex items-center justify-between">
            <h2 className="text-3xl font-bold">All Snippets</h2>
            <AddSnippetDialog />
         </div>

         {/* Search and Filter */}
         <div className="flex flex-col sm:flex-row gap-4">
            <Input
               placeholder="Search snippets..."
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
               className="max-w-sm"
            />
            <div className="flex flex-wrap gap-2">
               <Button
                  variant={selectedTag === "" ? "default" : "outline"}
                  onClick={() => setSelectedTag("")}
                  size="sm"
               >
                  All
               </Button>
               {allTags.map((tag) => (
                  <Button
                     key={tag}
                     variant={selectedTag === tag ? "default" : "outline"}
                     onClick={() => setSelectedTag(tag)}
                     size="sm"
                  >
                     {tag}
                  </Button>
               ))}
            </div>
         </div>

         {/* Snippets Table */}
         <div className="border rounded-lg">
            <Table>
               <TableHeader>
                  <TableRow>
                     <TableHead>Title</TableHead>
                     <TableHead>Description</TableHead>
                     <TableHead>Tags</TableHead>
                     <TableHead>Language</TableHead>
                     <TableHead className="w-[100px]">Actions</TableHead>
                  </TableRow>
               </TableHeader>
               <TableBody>
                  {filteredSnippets.map((snippet) => (
                     <TableRow key={snippet.id}>
                        <TableCell className="font-medium">{snippet.title}</TableCell>
                        <TableCell className="max-w-xs truncate">{snippet.description}</TableCell>
                        <TableCell>
                           <div className="flex flex-wrap gap-1">
                              {snippet.tags.map((tag) => (
                                 <Badge key={tag} variant="secondary" className="text-xs">
                                    {tag}
                                 </Badge>
                              ))}
                           </div>
                        </TableCell>
                        <TableCell>
                           <Badge variant="outline">{snippet.language}</Badge>
                        </TableCell>
                        <TableCell>
                           <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                 <Button variant="ghost" size="sm">
                                    ⋯
                                 </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent>
                                 <DropdownMenuItem>Edit</DropdownMenuItem>
                                 <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                       <DropdownMenuItem
                                          className="text-red-600"
                                          onSelect={(e) => {
                                             e.preventDefault();
                                             setSnippetToDelete(snippet.id);
                                             setDeleteDialogOpen(true);
                                          }}
                                       >
                                          Delete
                                       </DropdownMenuItem>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                       <AlertDialogHeader>
                                          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                          <AlertDialogDescription>
                                             This action cannot be undone. This will permanently delete the snippet "
                                             {snippet.title}".
                                          </AlertDialogDescription>
                                       </AlertDialogHeader>
                                       <AlertDialogFooter>
                                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                                          <AlertDialogAction
                                             onClick={() => handleDelete(snippet.id)}
                                             className="bg-red-600 hover:bg-red-700"
                                          >
                                             Delete
                                          </AlertDialogAction>
                                       </AlertDialogFooter>
                                    </AlertDialogContent>
                                 </AlertDialog>
                              </DropdownMenuContent>
                           </DropdownMenu>
                        </TableCell>
                     </TableRow>
                  ))}
               </TableBody>
            </Table>
         </div>

         {filteredSnippets.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">No snippets found matching your criteria.</div>
         )}
      </div>
   );
}
