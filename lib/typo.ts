export function fr(text: string) {
  return text
    .replace(/ ([:»])/g, " $1")
    .replace(/« /g, "« ")
    .replace(/ ([;!?])/g, " $1")
    .replace(/ ·/g, " ·")
    .replace(/(\d) (\d{3})(?!\d)/g, "$1 $2")
    .replace(/(\d) (€|%|m²|h\b|min\b)/g, "$1 $2");
}
