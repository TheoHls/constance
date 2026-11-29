import { NoteIcon } from './NoteIcon'

type DayDotProps = {
  size: 'S' | 'M' | 'L' | 'M + note'
  /** inactive : avant la création de l'habitude ou après aujourd'hui (Heatmap, Habit card). */
  habit: 'done' | 'not done' | 'inactive'
  today?: boolean
}

const sizeClasses: Record<DayDotProps['size'], string> = {
  S: 'size-[8px]',
  M: 'size-[12px]',
  'M + note': 'size-[12px]',
  L: 'size-[16px]',
}

export function DayDot({ size, habit, today = false }: DayDotProps) {
  const done = habit === 'done'
  const border = habit === 'not done' && !today
  return (
    <span
      className={`flex shrink-0 items-center justify-center overflow-clip rounded-full ${sizeClasses[size]} ${
        done ? 'bg-background-accent' : 'bg-background-elevated'
      } ${border ? 'border border-border-subtle' : ''} ${habit === 'inactive' ? 'opacity-75' : ''} ${today ? 'today-ring' : ''}`}
    >
      {size === 'M + note' && <NoteIcon color={done ? 'dark' : 'light'} />}
    </span>
  )
}
