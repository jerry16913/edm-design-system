"use client";

import { use, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Save, History, Send } from "lucide-react";
import { useProjectsStore } from "@/lib/store/projects-store";
import { useEdmStore } from "@/lib/store/edm-store";
import { Header } from "@/components/layout/header";
import { EditorWorkspace } from "@/components/editor/editor-workspace";
import { PreviewPanel } from "@/components/editor/preview-panel";
import { TestSendDialog } from "@/components/send/test-send-dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

export default function ProjectEditorPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = use(params);
  const { projects, loadProjects } = useProjectsStore();
  const setProjectId = useEdmStore((s) => s.setProjectId);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  useEffect(() => {
    setProjectId(projectId);
  }, [projectId, setProjectId]);

  const project = projects.find((p) => p.id === projectId);
  const name = project?.name || "未命名專案";

  const statusLabels: Record<string, string> = {
    draft: "草稿",
    ready: "就緒",
    sent: "已發送",
  };

  return (
    <>
      <Header>
        <div className="flex flex-1 items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Link href="/projects" className="shrink-0">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <h1 className="text-lg font-semibold truncate">{name}</h1>
            {project && (
              <Badge variant="secondary" className="shrink-0">
                {statusLabels[project.status] || project.status}
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={() => toast.success("版本已儲存")}
            >
              <Save className="mr-2 h-4 w-4" />
              儲存版本
            </Button>
            <TestSendDialog projectName={name} />
            <Link href={`/projects/${projectId}/versions`}>
              <Button variant="outline" size="sm">
                <History className="mr-2 h-4 w-4" />
                歷史紀錄
              </Button>
            </Link>
          </div>
        </div>
      </Header>

      <div className="flex-1 flex overflow-hidden">
        {/* Left: Editor */}
        <div className="w-full lg:w-1/2 xl:w-[45%] border-r overflow-hidden">
          <EditorWorkspace />
        </div>
        {/* Right: Preview */}
        <div className="hidden lg:block lg:w-1/2 xl:w-[55%] bg-muted/30 overflow-hidden">
          <PreviewPanel />
        </div>
      </div>
    </>
  );
}
