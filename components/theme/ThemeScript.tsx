import { siteConfig } from '@/lib/config'

/**
 * Inline script to prevent flash of unstyled content
 * Runs before React hydration to apply theme immediately
 */
export function ThemeScript() {
  const defaultTheme = siteConfig.theme.defaultTheme
  const defaultMode = siteConfig.theme.defaultMode

  const script = `
(function() {
  try {
    var theme = localStorage.getItem('fsg-theme') || '${defaultTheme}';
    var mode = localStorage.getItem('fsg-mode') || '${defaultMode}';

    document.documentElement.setAttribute('data-theme', theme);

    var isDark = mode === 'dark' ||
      (mode === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);

    if (isDark) {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`

  return (
    <script
      dangerouslySetInnerHTML={{ __html: script }}
      // Suppress hydration warning since this intentionally differs
      suppressHydrationWarning
    />
  )
}
