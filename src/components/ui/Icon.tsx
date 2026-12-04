/**
 * Inline SVG icon whose inner markup (paths/shapes on a 24x24 grid) is managed in the CMS icon library.
 * Content is editor-controlled and trusted; sanitise on the CMS side.
 */
export function Icon({ markup, hidden }: { markup: string; hidden?: boolean }) {
  return <svg viewBox="0 0 24 24" aria-hidden={hidden ? "true" : undefined} dangerouslySetInnerHTML={{ __html: markup }} />;
}
