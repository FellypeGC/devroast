import {
  AnalysisCardDescription,
  AnalysisCardLabel,
  AnalysisCardRoot,
  AnalysisCardTitle,
} from '@/components/ui/analysis-card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CodeBlockWithHeader } from '@/components/ui/code-block';
import { DiffLine } from '@/components/ui/diff-line';
import { ScoreRing } from '@/components/ui/score-ring';
import { Toggle } from '@/components/ui/toggle';

const sectionStyles = 'space-y-4';
const titleStyles = 'text-lg font-semibold text-foreground';
const demoContainerStyles =
  'flex flex-wrap items-center gap-4 p-4 rounded-lg bg-card border border-border';

export default function ComponentsPage() {
  return (
    <div className="min-h-screen bg-background p-8 space-y-12">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">UI Components</h1>
        <p className="text-muted-foreground">
          Showcase de todos os componentes de UI disponíveis
        </p>
      </header>

      <section className={sectionStyles}>
        <h2 className={titleStyles}>Button</h2>

        <div className={demoContainerStyles}>
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
        </div>

        <h3 className="text-sm font-medium text-muted-foreground">Sizes</h3>
        <div className={demoContainerStyles}>
          <Button size="sm">Small</Button>
          <Button size="default">Default</Button>
          <Button size="lg">Large</Button>
          <Button size="icon">Icon</Button>
        </div>

        <h3 className="text-sm font-medium text-muted-foreground">States</h3>
        <div className={demoContainerStyles}>
          <Button disabled>Disabled</Button>
          <Button>Loading...</Button>
        </div>
      </section>

      <section className={sectionStyles}>
        <h2 className={titleStyles}>Toggle</h2>

        <div className={demoContainerStyles}>
          <Toggle label="roast mode" checked />
          <Toggle label="roast mode" />
        </div>
      </section>

      <section className={sectionStyles}>
        <h2 className={titleStyles}>Badge</h2>

        <div className={demoContainerStyles}>
          <Badge variant="critical">critical</Badge>
          <Badge variant="warning">warning</Badge>
          <Badge variant="good">good</Badge>
          <Badge variant="verdict">needs_serious_help</Badge>
        </div>

        <h3 className="text-sm font-medium text-muted-foreground">
          Without Dot
        </h3>
        <div className={demoContainerStyles}>
          <Badge variant="critical" showDot={false}>
            critical
          </Badge>
          <Badge variant="warning" showDot={false}>
            warning
          </Badge>
        </div>
      </section>

      <section className={sectionStyles}>
        <h2 className={titleStyles}>DiffLine</h2>

        <div className="space-y-1 bg-input p-4 rounded-lg">
          <DiffLine variant="removed" code="var total = 0;" />
          <DiffLine variant="added" code="const total = 0;" />
          <DiffLine
            variant="context"
            code="for (let i = 0; i < items.length; i++) {"
          />
        </div>
      </section>

      <section className={sectionStyles}>
        <h2 className={titleStyles}>CodeBlock</h2>

        <div className="max-w-2xl">
          <CodeBlockWithHeader
            code={`function calculateTotal(items) {
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    total += items[i].price;
  }
  return total;
}`}
            language="javascript"
            fileName="calculate.js"
          />
        </div>
      </section>

      <section className={sectionStyles}>
        <h2 className={titleStyles}>AnalysisCard</h2>

        <div className="grid gap-4 max-w-xl">
          <AnalysisCardRoot variant="critical">
            <AnalysisCardLabel>critical</AnalysisCardLabel>
            <AnalysisCardTitle>
              using var instead of const/let
            </AnalysisCardTitle>
            <AnalysisCardDescription>
              the var keyword is function-scoped rather than block-scoped, which
              can lead to unexpected behavior and bugs. modern javascript uses
              const for immutable bindings and let for mutable ones.
            </AnalysisCardDescription>
          </AnalysisCardRoot>

          <AnalysisCardRoot variant="warning">
            <AnalysisCardLabel>warning</AnalysisCardLabel>
            <AnalysisCardTitle>unused variable detected</AnalysisCardTitle>
            <AnalysisCardDescription>
              the variable &apos;total&apos; is declared but never used in this
              function.
            </AnalysisCardDescription>
          </AnalysisCardRoot>

          <AnalysisCardRoot variant="success">
            <AnalysisCardLabel>good</AnalysisCardLabel>
            <AnalysisCardTitle>proper error handling</AnalysisCardTitle>
            <AnalysisCardDescription>
              try-catch block properly handles async operations.
            </AnalysisCardDescription>
          </AnalysisCardRoot>
        </div>
      </section>

      <section className={sectionStyles}>
        <h2 className={titleStyles}>ScoreRing</h2>

        <div className={demoContainerStyles}>
          <ScoreRing score={3.5} />
          <ScoreRing score={7.2} />
          <ScoreRing score={10} />
        </div>
      </section>
    </div>
  );
}
