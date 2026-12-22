import {
  Activity,
  AlignCenter,
  AudioWaveform,
  BadgeCheck,
  Bandage,
  CircleHelp,
  ClipboardCheck,
  ClipboardList,
  Clock,
  Cpu,
  Droplet,
  Droplets,
  Ear,
  HeartPulse,
  History,
  Hospital,
  Images,
  Lightbulb,
  Mic,
  PersonStanding,
  Radiation,
  Scissors,
  Search,
  ShieldCheck,
  Star,
  Trophy,
  UserRound,
  Users,
  Video,
  Wind,
  Wrench,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const lucideIcons: Record<string, LucideIcon | undefined> = {
  activity: Activity,
  'align-center': AlignCenter,
  bandaid: Bandage,
  'camera-video': Video,
  'clipboard2-check': ClipboardCheck,
  'clipboard2-heart': ClipboardCheck,
  'clipboard2-pulse': ClipboardList,
  clock: Clock,
  'clock-history': History,
  cpu: Cpu,
  droplet: Droplet,
  'droplet-half': Droplets,
  ear: Ear,
  'heart-pulse': HeartPulse,
  hospital: Hospital,
  images: Images,
  lightbulb: Lightbulb,
  lungs: Wind,
  mic: Mic,
  people: Users,
  'person-badge': UserRound,
  'person-walking': PersonStanding,
  radioactive: Radiation,
  scissors: Scissors,
  'search-heart': Search,
  'shield-check': ShieldCheck,
  soundwave: AudioWaveform,
  'star-fill': Star,
  tools: Wrench,
  trophy: Trophy,
  wind: Wind,
  'circle-help': CircleHelp,
  'patch-check-fill': BadgeCheck,
}

function resolveIcon(name: string) {
  const key = name.replace(/^bi\s+/, '').replace(/^bi-/, '')
  return lucideIcons[key]
}

type DataIconProps = {
  name: string
  size?: number
  className?: string
}

/**
 * Renders an icon named in the data files.
 * The <i> wrapper is kept so the template CSS keeps controlling size and color.
 */
export default function DataIcon({ name, size, className }: DataIconProps) {
  const Icon = resolveIcon(name)

  if (!Icon) return null

  if (size) {
    return (
      <Icon
        size={size}
        strokeWidth={1.8}
        className={className}
        aria-hidden="true"
      />
    )
  }

  return (
    <i className={className}>
      <Icon className="h-[1em] w-[1em]" strokeWidth={1.8} aria-hidden="true" />
    </i>
  )
}
