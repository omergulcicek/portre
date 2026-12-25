type Mail = { left: number; top: number; columns: number; rows: number; size: number }

/** Rows of open links. Every other row is half a link further in, and one shorter. */
export const chainMail = ({ left, top, columns, rows, size }: Mail) =>
  Array.from({ length: rows }, (_, row) => {
    const inner = row % 2
    const link = `a${size} ${size} 0 0 0 ${size * 2} 0`
    return `M${left + inner * size} ${top + row * size * 1.5}${link.repeat(columns - inner)}`
  }).join("")
