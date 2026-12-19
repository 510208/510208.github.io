export function dropdownTabTarget(
  trigger: HTMLElement,
  panel: HTMLElement,
  backwards: boolean,
) {
  const candidates = Array.from(
    document.querySelectorAll<HTMLElement>(
      "a[href], button, input, select, textarea, [tabindex], summary",
    ),
  ).filter(
    (element) =>
      element.tabIndex >= 0 &&
      !element.matches(":disabled") &&
      !element.closest('[hidden], [inert], [aria-hidden="true"]') &&
      !panel.contains(element) &&
      element.getClientRects().length > 0 &&
      getComputedStyle(element).visibility !== "hidden",
  );
  // 正 tabindex 依瀏覽器焦點順序優先，其餘維持文件順序。
  candidates.sort(
    (a, b) => (a.tabIndex || Infinity) - (b.tabIndex || Infinity),
  );
  const index = candidates.indexOf(trigger);
  return candidates[index + (backwards ? -1 : 1)] ?? trigger;
}
