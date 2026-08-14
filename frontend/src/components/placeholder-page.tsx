import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageIntro } from "@/components/page-intro";

type PlaceholderPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  note: string;
};

export function PlaceholderPage({
  eyebrow,
  title,
  description,
  note,
}: PlaceholderPageProps) {
  return (
    <div className="space-y-8">
      <PageIntro eyebrow={eyebrow} title={title} description={description} />
      <Card className="max-w-4xl">
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{note}</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-7 text-slate-500">
            Phase 1 layout only. Functional workflows will be added incrementally.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

