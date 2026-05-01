/**
 * Responsive Breakpoints Configuration
 * Mobile-first approach
 */

export const BREAKPOINTS = {
  xs: 320,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1440
} as const;

export type BreakpointKey = keyof typeof BREAKPOINTS;

/**
 * Media query helper
 */
export const mediaQueries = {
  xs: `(min-width: ${BREAKPOINTS.xs}px)`,
  sm: `(min-width: ${BREAKPOINTS.sm}px)`,
  md: `(min-width: ${BREAKPOINTS.md}px)`,
  lg: `(min-width: ${BREAKPOINTS.lg}px)`,
  xl: `(min-width: ${BREAKPOINTS.xl}px)`,
  '2xl': `(min-width: ${BREAKPOINTS['2xl']}px)`,
  
  // Mobile-first max-width queries
  'max-xs': `(max-width: ${BREAKPOINTS.xs - 1}px)`,
  'max-sm': `(max-width: ${BREAKPOINTS.sm - 1}px)`,
  'max-md': `(max-width: ${BREAKPOINTS.md - 1}px)`,
  'max-lg': `(max-width: ${BREAKPOINTS.lg - 1}px)`,
  'max-xl': `(max-width: ${BREAKPOINTS.xl - 1}px)`,
  'max-2xl': `(max-width: ${BREAKPOINTS['2xl'] - 1}px)`,
  
  // Range queries
  'sm-md': `(min-width: ${BREAKPOINTS.sm}px) and (max-width: ${BREAKPOINTS.md - 1}px)`,
  'md-lg': `(min-width: ${BREAKPOINTS.md}px) and (max-width: ${BREAKPOINTS.lg - 1}px)`,
  'lg-xl': `(min-width: ${BREAKPOINTS.lg}px) and (max-width: ${BREAKPOINTS.xl - 1}px)`,
  
  // Device-specific
  mobile: `(max-width: ${BREAKPOINTS.md - 1}px)`,
  tablet: `(min-width: ${BREAKPOINTS.md}px) and (max-width: ${BREAKPOINTS.lg - 1}px)`,
  desktop: `(min-width: ${BREAKPOINTS.lg}px)`,
  
  // Touch devices
  touch: '(hover: none) and (pointer: coarse)',
  'no-touch': '(hover: hover) and (pointer: fine)',
  
  // Orientation
  portrait: '(orientation: portrait)',
  landscape: '(orientation: landscape)',
  
  // High DPI
  'high-dpi': '(min-resolution: 2dppx)',
  
  // Reduced motion
  'prefers-reduced-motion': '(prefers-reduced-motion: reduce)',
  'prefers-motion': '(prefers-reduced-motion: no-preference)',
  
  // Dark mode
  'dark-mode': '(prefers-color-scheme: dark)',
  'light-mode': '(prefers-color-scheme: light)'
} as const;

export type MediaQueryKey = keyof typeof mediaQueries;

/**
 * Check if a media query matches
 */
export function matchesMediaQuery(query: MediaQueryKey | string): boolean {
  if (typeof window === 'undefined') return false;
  
  const queryString = query in mediaQueries 
    ? mediaQueries[query as MediaQueryKey]
    : query;
  
  return window.matchMedia(queryString).matches;
}

/**
 * Listen to media query changes
 */
export function onMediaQueryChange(
  query: MediaQueryKey | string,
  callback: (matches: boolean) => void
): () => void {
  if (typeof window === 'undefined') return () => {};
  
  const queryString = query in mediaQueries 
    ? mediaQueries[query as MediaQueryKey]
    : query;
  
  const mediaQueryList = window.matchMedia(queryString);
  
  const handler = (e: MediaQueryListEvent | MediaQueryList) => {
    callback(e.matches);
  };
  
  mediaQueryList.addEventListener('change', handler);
  
  // Return unsubscribe function
  return () => {
    mediaQueryList.removeEventListener('change', handler);
  };
}

/**
 * Get current breakpoint
 */
export function getCurrentBreakpoint(): BreakpointKey {
  if (!matchesMediaQuery('md')) return 'xs';
  if (!matchesMediaQuery('lg')) return 'md';
  if (!matchesMediaQuery('xl')) return 'lg';
  if (!matchesMediaQuery('2xl')) return 'xl';
  return '2xl';
}
