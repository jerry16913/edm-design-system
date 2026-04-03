"use client";

import { Link2 } from "lucide-react";
import { Input } from "@/components/ui/input";

interface LinkEditorProps {
  value: string;
  onChange: (url: string) => void;
}

export function LinkEditor({ value, onChange }: LinkEditorProps) {
  return (
    <div className="flex items-center gap-2">
      <Link2 className="h-4 w-4 text-muted-foreground shrink-0" />
      <Input
        type="url"
        placeholder="https://..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-8 text-xs"
      />
    </div>
  );
}
