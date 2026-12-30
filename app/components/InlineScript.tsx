"use client";

/**
 * A script that runs while the browser reads the HTML. In the browser React gets a harmless type,
 * which stops its "script tag" warning. See Next's guide "preventing flash before hydration".
 */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
