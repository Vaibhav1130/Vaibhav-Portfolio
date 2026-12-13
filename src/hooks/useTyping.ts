import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

/** Types and erases each word in turn. With reduced motion it simply swaps words. */
export function useTyping(words: string[], active = true) {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [text, setText] = useState(reduce ? words[0] : '')
  const [erasing, setErasing] = useState(false)

  useEffect(() => {
    if (!active) return
    if (reduce) {
      const id = setInterval(() => setIndex((i) => (i + 1) % words.length), 2600)
      return () => clearInterval(id)
    }
    const word = words[index]
    let delay = erasing ? 32 : 75
    if (!erasing && text === word) delay = 1700
    if (erasing && text === '') delay = 350
    const id = setTimeout(() => {
      if (!erasing && text === word) return setErasing(true)
      if (erasing && text === '') {
        setErasing(false)
        return setIndex((i) => (i + 1) % words.length)
      }
      setText(erasing ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1))
    }, delay)
    return () => clearTimeout(id)
  }, [active, reduce, index, text, erasing, words])

  return reduce ? words[index] : text
}
