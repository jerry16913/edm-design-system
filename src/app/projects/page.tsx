"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { FolderOpen } from "lucide-react";
import { useProjectsStore } from "@/lib/store/projects-store";
import { Header } from "@/components/layout/header";
import { ProjectCard } from "@/components/projects/project-card";
import { CreateProjectDialog } from "@/components/projects/create-project-dialog";
import { EmptyState } from "@/components/shared/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useState } from "react";
import { toast } from "sonner";

export default function ProjectsPage() {
  const router = useRouter();
  const { projects, loading, loadProjects, addProject, deleteProject } =
    useProjectsStore();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  function handleCreate(name: string, description: string) {
    const project = addProject(name, description);
    toast.success("專案已建立");
    router.push(`/projects/${project.id}`);
  }

  function handleDelete() {
    if (deleteId) {
      deleteProject(deleteId);
      toast.success("專案已刪除");
      setDeleteId(null);
    }
  }

  return (
    <>
      <Header>
        <div className="flex flex-1 items-center justify-between">
          <h1 className="text-lg font-semibold">EDM 專案</h1>
          <CreateProjectDialog onConfirm={handleCreate} />
        </div>
      </Header>

      <div className="flex-1 p-6">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="space-y-2">
                <Skeleton className="aspect-[3/4] w-full rounded-lg" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        ) : projects.length === 0 ? (
          <EmptyState
            icon={FolderOpen}
            title="尚無專案"
            description="建立你的第一個 EDM 專案來開始使用。"
            action={<CreateProjectDialog onConfirm={handleCreate} />}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onDelete={setDeleteId}
              />
            ))}
          </div>
        )}
      </div>

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>確定刪除專案？</AlertDialogTitle>
            <AlertDialogDescription>
              此操作無法復原，將永久刪除該專案及所有相關資料。
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>取消</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete}>刪除</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
