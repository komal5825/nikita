import { Badge } from '@/components/ui/badge';
import { Candidate } from '@/lib/mockData';

interface StageBadgeProps {
  stage: Candidate['stage'];
}

const stageConfig = {
  applied: { label: 'Applied', className: 'bg-secondary text-secondary-foreground' },
  shortlisted: { label: 'Shortlisted', className: 'bg-primary/20 text-primary' },
  'ai-interview': { label: 'AI Interview', className: 'bg-accent/20 text-accent' },
  'panel-interview': { label: 'Panel Interview', className: 'bg-warning/20 text-warning' },
  offered: { label: 'Offered', className: 'bg-accent text-accent-foreground' },
  rejected: { label: 'Rejected', className: 'bg-destructive/20 text-destructive' },
};

export function StageBadge({ stage }: StageBadgeProps) {
  const config = stageConfig[stage];
  return (
    <Badge variant="outline" className={config.className}>
      {config.label}
    </Badge>
  );
}
