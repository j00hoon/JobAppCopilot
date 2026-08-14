type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  return (
    <header className="max-w-4xl space-y-4 pt-2">
      <p className="text-sm font-semibold uppercase tracking-[0.34em] text-slate-500">
        {eyebrow}
      </p>
      <div className="space-y-3">
        <h1 className="text-4xl font-semibold tracking-tight text-slate-950">
          {title}
        </h1>
        <p className="max-w-3xl text-lg leading-8 text-slate-600">
          {description}
        </p>
      </div>
    </header>
  );
}

