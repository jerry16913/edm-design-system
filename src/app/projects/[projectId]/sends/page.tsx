"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Send } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/shared/empty-state";
import { mockApi } from "@/lib/mock-data";
import type { TestSend } from "@/lib/types";

export default function SendsPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = use(params);
  const [sends, setSends] = useState<TestSend[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    mockApi.getTestSends(projectId).then((data) => {
      setSends(data);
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
          <h1 className="text-lg font-semibold">發送紀錄</h1>
        </div>
      </Header>

      <div className="flex-1 p-6">
        {!loading && sends.length === 0 ? (
          <EmptyState
            icon={Send}
            title="尚無發送紀錄"
            description="從編輯器發送測試信後即可在此查看紀錄。"
          />
        ) : (
          <div className="max-w-2xl mx-auto space-y-3">
            {sends.map((send) => (
              <Card key={send.id}>
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{send.recipientEmail}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {send.subject}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <Badge
                      variant={send.status === "sent" ? "default" : "destructive"}
                    >
                      {send.status === "sent" ? "已發送" : "失敗"}
                    </Badge>
                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date(send.sentAt).toLocaleString()}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
