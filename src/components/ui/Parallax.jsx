import React, { useRef } from 'react'
// eslint-disable-next-line no-unused-vars
import { motion, useScroll, useTransform } from 'framer-motion'

const Parallax = ({
  children,
  speed = 0.5,
  direction = 'up',
  className = '',
  ...props
}) => {
  const ref = useRef(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  // Create transforms directly at the component level to avoid hook rule violations
  const yTransformUp = useTransform(scrollYProgress, [0, 1], [0, -100 * speed])
  const yTransformDown = useTransform(scrollYProgress, [0, 1], [0, 100 * speed])
  const xTransformLeft = useTransform(scrollYProgress, [0, 1], [0, -100 * speed])
  const xTransformRight = useTransform(scrollYProgress, [0, 1], [0, 100 * speed])

  // Determine which transform to use based on direction
  const getY = () => {
    switch (direction) {
      case 'up':
        return yTransformUp
      case 'down':
        return yTransformDown
      default:
        return 0
    }
  }

  const getX = () => {
    switch (direction) {
      case 'left':
        return xTransformLeft
      case 'right':
        return xTransformRight
      default:
        return 0
    }
  }

  const y = getY()
  const x = getX()

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        y,
        x,
      }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export default Parallax
