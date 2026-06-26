"use client";

import Image from "next/image";
import { ExternalLink, CodeXml, Pencil, Star, Trash2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Project } from "@/types/project";

interface ProjectCardProps {
  project: Project;
  onEdit: () => void;
  onDelete: () => void;
}

export function ProjectCard({ project, onEdit, onDelete }: ProjectCardProps) {
  return (
    <Card className="overflow-hidden py-0">
      <div className="relative h-44 w-full bg-muted">
        <Image
          src={project.thumbnail}
          alt={project.title}
          fill
          className="object-cover"
          unoptimized
        />
        {project.featured && (
          <Badge className="absolute left-2 top-2 gap-1 bg-amber-500 text-white">
            <Star className="size-3 fill-current" />
            Featured
          </Badge>
        )}
      </div>
      <CardContent className="space-y-2 pt-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold leading-tight">{project.title}</h3>
          <Badge variant="outline" className="shrink-0">
            {project.category}
          </Badge>
        </div>
        <p className="line-clamp-2 text-sm text-muted-foreground">{project.description}</p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.technologies.slice(0, 4).map((tech) => (
            <Badge key={tech} variant="secondary" className="text-[11px]">
              {tech}
            </Badge>
          ))}
          {project.technologies.length > 4 && (
            <Badge variant="secondary" className="text-[11px]">
              +{project.technologies.length - 4}
            </Badge>
          )}
        </div>
      </CardContent>
      <CardFooter className="flex items-center justify-between gap-2 border-t py-3">
        <div className="flex gap-1">
          {project.githubUrl && (
            <Button variant="ghost" size="icon" asChild className="size-8">
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <CodeXml className="size-4" />
              </a>
            </Button>
          )}
          {project.liveUrl && (
            <Button variant="ghost" size="icon" asChild className="size-8">
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="size-4" />
              </a>
            </Button>
          )}
        </div>
        <div className="flex gap-1">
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
      </CardFooter>
    </Card>
  );
}
