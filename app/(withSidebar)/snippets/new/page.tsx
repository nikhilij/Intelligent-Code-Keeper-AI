"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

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

export default function NewSnippetPage() {
   const router = useRouter();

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

      toast("Snippet Saved!", {
         description: "Your new code snippet has been saved.",
      });

      // Reset the form and redirect to snippets page
      form.reset();
      router.push("/snippets");
   }

   return (
      <div className="max-w-2xl mx-auto space-y-6">
         <div>
            <h2 className="text-3xl font-bold">Add New Snippet</h2>
            <p className="text-muted-foreground mt-2">Save a new code snippet, command, or resource.</p>
         </div>

         <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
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
                        <Select onValueChange={field.onChange} value={field.value}>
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
                              placeholder="Paste your code here..."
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
               <div className="flex gap-4">
                  <Button type="submit">Save Snippet</Button>
                  <Button type="button" variant="outline" onClick={() => router.push("/snippets")}>
                     Cancel
                  </Button>
               </div>
            </form>
         </Form>
      </div>
   );
}
