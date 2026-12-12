import { motion, useReducedMotion } from 'framer-motion'

const offsets = {
  up: { y: 30 },
  down: { y: -30 },
  left: { x: 36 },
  right: { x: -36 },
  none: {},
}

const EASE = [0.22, 1, 0.36, 1]

export default function Reveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.75,
  amount = 0.25,
  once = true,
  className = '',
  as = 'div',
  ...rest
}) {
  const reduce = useReducedMotion()
  const Tag = motion[as] ?? motion.div
  const offset = reduce ? {} : (offsets[direction] ?? offsets.up)

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount }}
      transition={{
        duration: reduce ? 0 : duration,
        delay: reduce ? 0 : delay,
        ease: EASE,
      }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
