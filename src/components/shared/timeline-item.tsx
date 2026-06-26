import { type LucideIcon, Pencil, Trash2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface TimelineItemProps {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  meta: string;
  description?: string;
  badge?: string;
  onEdit: () => void;
  onDelete: () => void;
}

export function TimelineItem({
  icon: Icon,
  title,
  subtitle,
  meta,
  description,
  badge,
  onEdit,
  onDelete,
}: TimelineItemProps) {
  return (
    <Card>
      <CardContent className="flex items-start gap-4">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Icon className="size-5" />
        </div>
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-semibold">{title}</h3>
            {badge && (
              <Badge variant="secondary" className="text-[11px]">
                {badge}
              </Badge>
            )}
          </div>
          <p className="text-sm text-muted-foreground">{subtitle}</p>
          <p className="text-xs font-medium text-muted-foreground/80">{meta}</p>
          {description && <p className="pt-1 text-sm leading-relaxed">{description}</p>}
        </div>
        <div className="flex shrink-0 gap-1">
          <Button variant="ghost" size="icon" className="size-8" onClick={onEdit}>
            <Pencil className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="size-8 text-destructive hover:text-destructive"
            onClick={onDelete}
          >
            <Trash2 className="size-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
