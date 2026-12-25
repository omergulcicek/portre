/** Lets the background fill a drawing up to its corners. For a file, whose corners would stay empty. */
export function squareCorners(svg: SVGSVGElement) {
  const [x = 0, y = 0, width = 0, height = 0] = (svg.getAttribute("viewBox") ?? "")
    .split(" ")
    .map(Number)
  svg
    .querySelector(".portrait-edge")
    ?.setAttribute("d", `M${x} ${y}H${x + width}V${y + height}H${x}Z`)
  svg.querySelector(".portrait-ground")?.setAttribute("rx", "0")
}
