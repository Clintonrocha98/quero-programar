import {
  Code,
  Map,
  BookOpen,
  FileText,
  Bug,
  Wrench,
  Monitor,
  Briefcase,
  Users,
  LayoutTemplate,
  Share2,
  MessageCircle,
  Terminal,
  Coffee,
  Layers,
  Database,
  Handshake,
  Network,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

// navigation.ts keeps the icon as a string. This map connects the string to the Lucide component.
export const IconMap: Record<string, LucideIcon> = {
  Code,
  Map,
  BookOpen,
  FileText,
  Bug,
  Wrench,
  Monitor,
  Briefcase,
  Users,
  LayoutTemplate,
  Share2,
  MessageCircle,
  Terminal,
  Coffee,
  Layers,
  Database,
  Handshake,
  Network,
}

export type IconName = keyof typeof IconMap
