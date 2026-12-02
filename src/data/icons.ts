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

// navigation.ts guarda o ícone como string. Este mapa liga a string ao componente do Lucide.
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
