import { Dispatch, SetStateAction } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

interface Props {
  selected: string
  setSelected: Dispatch<SetStateAction<string>>
  href: string
  children: string
  value: string
  variant?: 'vertical' | 'horizontal'
}

const MotionLink = motion(Link)

export const SideBarLink = ({
  setSelected,
  selected,
  children,
  href,
  value,
  variant = 'vertical',
}: Props) => {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()

    const element = document.getElementById(value)
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 140, // Offset for the header
        behavior: 'smooth',
      })
      setSelected(value)
    }
  }

  return (
    <MotionLink
      initial={variant === 'vertical' ? { x: -70 } : { y: -20 }}
      animate={variant === 'vertical' ? { x: 0 } : { y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      href={href}
      onClick={handleClick}
      className={`px-4 py-4 shrink-0 flex items-center justify-center text-sm transition-all ${
        variant === 'vertical' ? 'writing-vertical w-full border-r-2' : 'border-b-2'
      } ${
        selected === value
          ? 'bg-muted/10 border-primary text-foreground'
          : `border-transparent hover:${
              variant === 'vertical' ? 'border-r-border' : 'border-b-border'
            } text-muted hover:bg-muted/5`
      }`}
    >
      {children}
    </MotionLink>
  )
}
