import { Copy, FileText } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { GeneratedAsset } from "@/lib/types";

type AIOutputCardProps = {
  asset: GeneratedAsset;
};

export function AIOutputCard({ asset }: AIOutputCardProps) {
  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0">
        <div>
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-md bg-white/10 text-primary">
            <FileText className="h-5 w-5" />
          </div>
          <CardTitle className="text-base">{asset.title}</CardTitle>
        </div>
        <Button variant="ghost" size="icon" aria-label="Copiar conteúdo gerado">
          <Copy className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent>
        <p className="whitespace-pre-line text-sm leading-6 text-slate-300">{asset.content}</p>
      </CardContent>
    </Card>
  );
}
