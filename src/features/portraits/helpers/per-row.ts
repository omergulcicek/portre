/** How many items to put in a row so that the rows come out about equally long. */
export function perRow(count: number, most: number) {
  const rows = Math.ceil(count / most)
  return Math.ceil(count / rows)
}
