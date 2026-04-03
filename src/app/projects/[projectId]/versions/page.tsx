"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Image as ImageIcon, Download, Clock } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/shared/empty-state";
import { mockApi } from "@/lib/mock-data";
import type { EdmVersion } from "@/lib/types";

export default function VersionsPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = use(params);
  const [versions, setVersions] = useState<EdmVersion[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    mockApi.getVersions(projectId).then((data) => {
      setVersions(data);
      setLoading(false);
    });
  }, [projectId]);

  return (
    <>
      <Header>
        <div className="flex items-center gap-3">
          <Link href={`/projects/${projectId}`}>
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <h1 className="text-lg font-semibold">版本紀錄</h1>
        </div>
      </Header>

      <div className="flex-1 p-6">
        {!loading && versions.length === 0 ? (
          <EmptyState
            icon={Clock}
            title="尚無版本"
            description="從編輯器儲存版本後即可在此查看。"
          />
        ) : (
          <div className="max-w-2xl mx-auto space-y-4">
            {versions.map((version) => (
              <Card key={version.id}>
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="h-20 w-16 rounded bg-muted flex items-center justify-center overflow-hidden shrink-0">
                    {version.masterImageUrl ? (
                      <img
                        src={version.masterImageUrl}
                        alt={`Version ${version.versionNumber}`}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <ImageIcon className="h-6 w-6 text-muted-foreground/40" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="outline">v{version.versionNumber}</Badge>
                      <span className="text-xs text-muted-foreground">
                        {new Date(version.createdAt).toLocaleString()}
                      </span>
                    </div>
                    {version.note && (
                      <p className="text-sm text-muted-foreground">{version.note}</p>
                    )}
                  </div>
                  <Button variant="outline" size="sm">
                    <Download className="mr-2 h-4 w-4" />
                    下載 HTML
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
