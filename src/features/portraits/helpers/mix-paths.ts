const NUMBER = /-?\d+(?:\.\d+)?/g

/** The path on the way between two others, which have the same commands with other numbers. */
export function mixPaths(from: string, to: string, progress: number) {
  const ends = to.match(NUMBER) ?? []
  let index = 0
  return from.replace(NUMBER, (start) => {
    const end = Number(ends[index++] ?? start)
    return String(Math.round((+start + (end - +start) * progress) * 100) / 100)
  })
}
