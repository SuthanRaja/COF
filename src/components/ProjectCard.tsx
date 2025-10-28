import { BadgeCheck, Mail, Globe2, MessageSquare, FileText, Eye, Trash2, type LucideIcon } from "lucide-react";
import { Button } from "./ui/button";
import { forwardRef } from "react";

type Channel = "Email" | "Landing Page" | "Blog" | "CLM" | string;

export type ProjectCardProps = {
  title: string;
  description: string;
  statusLabel?: string;
  statusColor?: string;
  channels: Channel[];
  brand: string;
  audience: string;
  progressPercent: number;
  createdAt: string;
  modifiedAt: string;
  onView?: () => void;
  onDelete?: () => void;
  onEdit?: () => void;
  customActions?: Array<{
    label: string;
    icon?: LucideIcon;
    onClick: () => void;
    variant?: "default" | "outline" | "ghost" | "blueButton";
  }>;
  className?: string;
  showProgress?: boolean;
  showDates?: boolean;
  showChannels?: boolean;
  showActions?: boolean;
};

const channelIcon: Record<string, LucideIcon> = {
  Email: Mail,
  "Landing Page": Globe2,
  Blog: FileText,
  CLM: MessageSquare,
};

export const ProjectCard = forwardRef<HTMLDivElement, ProjectCardProps>(
  ({
    title,
    description,
    statusLabel = "Active",
    statusColor = "bg-[#26F8F5] text-black",
    channels,
    brand,
    audience,
    progressPercent,
    createdAt,
    modifiedAt,
    onView,
    onDelete,
    onEdit,
    customActions = [],
    className = "",
    showProgress = true,
    showDates = true,
    showChannels = true,
    showActions = true,
    ...props
  }, ref) => {
    const defaultActions = [
      ...(onView ? [{
        label: "View",
        icon: Eye,
        onClick: onView,
        variant: "default" as const
      }] : []),
      ...(onEdit ? [{
        label: "Edit",
        icon: Eye, // You can change this to an edit icon
        onClick: onEdit,
        variant: "outline" as const
      }] : []),
      ...(onDelete ? [{
        label: "Delete",
        icon: Trash2,
        onClick: onDelete,
        variant: "outline" as const
      }] : [])
    ];

    const allActions = customActions.length > 0 ? customActions : defaultActions;

    return (
      <div 
        ref={ref}
        className={`rounded-2xl border border-slate-200 bg-white p-6 shadow-sm ${className}`}
        {...props}
      >
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
            <p className="mt-3 max-w-prose text-slate-700">{description}</p>
          </div>
          <span className={`inline-flex items-center gap-2 rounded-full px-4 py-1 text-sm font-semibold ${statusColor}`}>
            {statusLabel}
          </span>
        </div>

        <div className="mt-6 space-y-4">
          {showChannels && (
            <div>
              <p className="text-sm font-semibold text-[#2E308E]">Channels:</p>
              <div className="mt-3 flex flex-wrap gap-3">
                {channels.map((c) => {
                  const Icon = channelIcon[c] || FileText;
                  return (
                    <span key={c} className="inline-flex items-center gap-2 rounded-full bg-[#EFEFFB] px-3 py-2 text-sm text-[#000048]">
                      <Icon className="h-4 w-4" /> {c}
                    </span>
                  );
                })}
              </div>
              <hr className="mt-4 border-black" />
            </div>
          )}

          <div>
            <p className="text-sm font-semibold text-[#2E308E]">Brand:</p>
            <p className="mt-1 text-slate-900">{brand}</p>
            <hr className="mt-4 border-black  " />
          </div>

          <div>
            <p className="text-sm font-semibold text-[#2E308E]">Target Audience:</p>
            <p className="mt-1 text-slate-900">{audience}</p>
            <hr className="mt-4 border-black" />
          </div>

          {showProgress && (
            <div>
              <p className="text-sm font-semibold text-[#2E308E]">Progress:</p>
              <div className="mt-2 h-2 w-full rounded-full bg-slate-200">
                <div
                  className="h-2 rounded-full bg-brand"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="mt-1 text-right text-xs font-semibold text-slate-500">{progressPercent}%</div>
              <hr className="mt-4 border-black" />
            </div>
          )}

          {showDates && (
            <div>
              <div className="flex flex-wrap items-center gap-3 text-sm text-[#000048] ">
                <span className="rounded-full bg-[#EFEFFB] px-3 py-1">Created: {createdAt}</span>
                <span className="rounded-full bg-[#EFEFFB] px-3 py-1">Modified: {modifiedAt}</span>
              </div>
            </div>
          )}
        </div>

        {showActions && allActions.length > 0 && (
          <div className="mt-6 flex items-center gap-3">
            <Button 
              className="flex-1 rounded-full px-6 bg-[#2E308E] hover:bg-[#2E308E]/90 hover:text-white" 
              variant="default"
              onClick={onView}
            >
              <Eye className="h-4 w-4" />
              View
            </Button>
            <Button 
              className="rounded p-4" 
              variant="outline"
              onClick={onDelete}
            >
              <Trash2 className="h-4 w-4 text-red-500" />
            </Button>
          </div>
        )}
      </div>
    );
  }
);

ProjectCard.displayName = "ProjectCard";




