"use client";

import Link from "next/link";
import { MoreHorizontal, Pencil, Trash2, Image as ImageIcon } from "lucide-react";
import type { EdmProject } from "@/lib/types";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const statusMap: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  draft: { label: "草稿", variant: "secondary" },
  ready: { label: "就緒", variant: "default" },
  sent: { label: "已發送", variant: "outline" },
};

interface ProjectCardProps {
  project: EdmProject;
  onDelete: (id: string) => void;
}

export function ProjectCard({ project, onDelete }: ProjectCardProps) {
  const status = statusMap[project.status] || statusMap.draft;

  return (
    <Card className="group overflow-hidden">
      <Link href={`/projects/${project.id}`}>
        <div className="aspect-[3/4] bg-muted flex items-center justify-center overflow-hidden">
          {project.thumbnailUrl ? (
            <img
              src={project.thumbnailUrl}
              alt={project.name}
              className="w-full h-full object-cover transition-transform group-hover:scale-105"
            />
          ) : (
            <ImageIcon className="h-12 w-12 text-muted-foreground/40" />
          )}
        </div>
      </Link>
      <CardHeader className="p-3 pb-1">
        <div className="flex items-start justify-between gap-2">
          <Link href={`/projects/${project.id}`} className="font-semibold text-sm hover:underline line-clamp-1">
            {project.name}
          </Link>
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="ghost" size="icon" className="h-7 w-7 shrink-0"><MoreHorizontal className="h-4 w-4" /></Button>} />
            <DropdownMenuContent align="end">
              <DropdownMenuItem render={<Link href={`/projects/${project.id}`} />}>
                <Pencil className="mr-2 h-4 w-4" />
                編輯
              </DropdownMenuItem>
              <DropdownMenuItem
                className="text-destructive"
                onClick={() => onDelete(project.id)}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                刪除
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardFooter className="p-3 pt-0 flex items-center justify-between">
        <Badge variant={status.variant}>{status.label}</Badge>
        <span className="text-xs text-muted-foreground">
          {new Date(project.updatedAt).toLocaleDateString()}
        </span>
      </CardFooter>
    </Card>
  );
}
