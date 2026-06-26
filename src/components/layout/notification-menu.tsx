"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { Bell, Mail } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
import { messagesService } from "@/services";

export function NotificationMenu() {
  const { data } = useQuery({
    queryKey: ["messages", "recent-unread"],
    queryFn: () => messagesService.getMessages({ status: "unread", limit: 5 }),
    refetchInterval: 30_000,
  });

  const messages = data?.data ?? [];
  const unreadTotal = data?.pagination.total ?? 0;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative" aria-label="Notifications">
          <Bell className="size-4.5" />
          {unreadTotal > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex size-4 items-center justify-center rounded-full bg-destructive text-[10px] font-medium text-white">
              {unreadTotal > 9 ? "9+" : unreadTotal}
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80 p-0">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <p className="text-sm font-semibold">Notifications</p>
          {unreadTotal > 0 && (
            <Badge variant="secondary">{unreadTotal} unread</Badge>
          )}
        </div>

        {messages.length === 0 ? (
          <div className="flex flex-col items-center gap-2 px-4 py-8 text-center">
            <Mail className="size-6 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">You&apos;re all caught up!</p>
          </div>
        ) : (
          <ScrollArea className="max-h-80">
            <div className="flex flex-col">
              {messages.map((msg) => (
                <Link
                  key={msg.id}
                  href="/messages"
                  className="flex gap-3 border-b px-4 py-3 last:border-0 hover:bg-accent"
                >
                  <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Mail className="size-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{msg.name}</p>
                    <p className="truncate text-xs text-muted-foreground">{msg.subject}</p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                      {formatDistanceToNow(new Date(msg.createdAt), { addSuffix: true })}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </ScrollArea>
        )}

        <div className="border-t p-2">
          <Button variant="ghost" className="w-full justify-center text-sm" asChild>
            <Link href="/messages">View all messages</Link>
          </Button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
