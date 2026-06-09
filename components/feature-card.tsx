import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { AITool } from "@/lib/types";

type FeatureCardProps = {
  tool: AITool;
};

export function FeatureCard({ tool }: FeatureCardProps) {
  const Icon = tool.icon;

  return (
    <Card className="h-full transition hover:-translate-y-1 hover:border-primary/45">
      <CardHeader>
        <div className="flex h-10 w-10 items-center justify-center rounded-md bg-white/10 text-primary">
          <Icon className="h-5 w-5" />
        </div>
        <CardTitle className="text-base">{tool.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-6 text-slate-300">{tool.description}</p>
      </CardContent>
    </Card>
  );
}
