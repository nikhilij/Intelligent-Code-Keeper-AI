"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

export function CodeExplainer() {
    return (
        <Card className="mt-8">
            <CardHeader>
                <CardTitle>AI Code Explainer</CardTitle>
            </CardHeader>
            <CardContent>
                <form className="space-y-4">
                    <Textarea
                        placeholder="Paste your code here..."
                        className="min-h-[150px] font-mono"
                    />
                    <Button type="submit">Explain Code</Button>
                </form>
            </CardContent>
        </Card>
    );
}
