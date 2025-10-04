export function parsePadding(padding: string) {
  let [paddingTop, paddingRight, paddingBottom, paddingLeft] =
    padding.split(' ');
  if (paddingRight == null) paddingRight = paddingTop;
  if (paddingBottom == null) paddingBottom = paddingTop;
  if (paddingLeft == null) paddingLeft = paddingRight;
  return [paddingTop, paddingRight, paddingBottom, paddingLeft];
}
