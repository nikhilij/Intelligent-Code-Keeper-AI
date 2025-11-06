"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner"; // <-- CHANGED: Import from sonner

import { Button } from "@/components/ui/button";
import {
   Dialog,
   DialogContent,
   DialogDescription,
   DialogHeader,
   DialogTitle,
   DialogTrigger,
} from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// import { useToast } from "@/components/ui/use-toast"; // <-- REMOVED

// 1. Define the schema for validation
const formSchema = z.object({
   title: z.string().min(2, {
      message: "Title must be at least 2 characters.",
   }),
   description: z.string().optional(),
   code: z.string().min(1, { message: "Code cannot be empty." }),
   language: z.string().min(1, { message: "Please select a language." }),
   tags: z.string().optional(),
});

export function AddSnippetDialog() {
   const [open, setOpen] = useState(false);
   // const { toast } = useToast(); // <-- REMOVED

   // 2. Define the form
   const form = useForm<z.infer<typeof formSchema>>({
      resolver: zodResolver(formSchema),
      defaultValues: {
         title: "",
         description: "",
         code: "",
         language: "",
         tags: "",
      },
   });

   // 3. Define a submit handler
   function onSubmit(values: z.infer<typeof formSchema>) {
      // In a real app, you'd send this to your database/API
      console.log("Form values:", values);

      // <-- CHANGED: sonner toast is a direct function call
      toast("Snippet Saved!", {
         description: "Your new code snippet has been saved.",
         // You can add action buttons, etc. here
      });

      // Reset the form and close the dialog
      form.reset();
      setOpen(false);
   }

   return (
      <Dialog open={open} onOpenChange={setOpen}>
         <DialogTrigger asChild>
            <Button>Add New Snippet</Button>
         </DialogTrigger>
         <DialogContent className="sm:max-w-[625px]">
            <DialogHeader>
               <DialogTitle>Add New Snippet</DialogTitle>
               <DialogDescription>Save a new code snippet, command, or resource.</DialogDescription>
            </DialogHeader>
            <Form {...form}>
               <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  {/* ... (All your FormField components remain exactly the same) ... */}
                  <FormField
                     control={form.control}
                     name="title"
                     render={({ field }) => (
                        <FormItem>
                           <FormLabel>Title</FormLabel>
                           <FormControl>
                              <Input placeholder="e.g., React Fetch Hook" {...field} />
                           </FormControl>
                           <FormMessage />
                        </FormItem>
                     )}
                  />
                  <FormField
                     control={form.control}
                     name="description"
                     render={({ field }) => (
                        <FormItem>
                           <FormLabel>Description (optional)</FormLabel>
                           <FormControl>
                              <Textarea placeholder="Brief description of the snippet..." {...field} />
                           </FormControl>
                           <FormMessage />
                        </FormItem>
                     )}
                  />
                  <FormField
                     control={form.control}
                     name="language"
                     render={({ field }) => (
                        <FormItem>
                           <FormLabel>Language</FormLabel>
                           <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                 <SelectTrigger>
                                    <SelectValue placeholder="Select a language" />
                                 </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                 <SelectItem value="javascript">JavaScript</SelectItem>
                                 <SelectItem value="typescript">TypeScript</SelectItem>
                                 <SelectItem value="python">Python</SelectItem>
                                 <SelectItem value="java">Java</SelectItem>
                                 <SelectItem value="csharp">C#</SelectItem>
                                 <SelectItem value="cpp">C++</SelectItem>
                                 <SelectItem value="go">Go</SelectItem>
                                 <SelectItem value="rust">Rust</SelectItem>
                                 <SelectItem value="php">PHP</SelectItem>
                                 <SelectItem value="ruby">Ruby</SelectItem>
                                 <SelectItem value="html">HTML</SelectItem>
                                 <SelectItem value="css">CSS</SelectItem>
                                 <SelectItem value="sql">SQL</SelectItem>
                                 <SelectItem value="bash">Bash</SelectItem>
                                 <SelectItem value="json">JSON</SelectItem>
                                 <SelectItem value="yaml">YAML</SelectItem>
                                 <SelectItem value="markdown">Markdown</SelectItem>
                                 <SelectItem value="other">Other</SelectItem>
                              </SelectContent>
                           </Select>
                           <FormMessage />
                        </FormItem>
                     )}
                  />
                  <FormField
                     control={form.control}
                     name="code"
                     render={({ field }) => (
                        <FormItem>
                           <FormLabel>Code</FormLabel>
                           <FormControl>
                              <Textarea
                                 placeholder="const [data, setData] = useState(null);"
                                 className="min-h-[200px] font-mono"
                                 {...field}
                              />
                           </FormControl>
                           <FormMessage />
                        </FormItem>
                     )}
                  />
                  <FormField
                     control={form.control}
                     name="tags"
                     render={({ field }) => (
                        <FormItem>
                           <FormLabel>Tags (comma-separated)</FormLabel>
                           <FormControl>
                              <Input placeholder="react, typescript, hook" {...field} />
                           </FormControl>
                           <FormMessage />
                        </FormItem>
                     )}
                  />
                  <Button type="submit">Save Snippet</Button>
               </form>
            </Form>
         </DialogContent>
      </Dialog>
   );
}
