import { Injectable, signal } from '@angular/core';

/**
 * Accessibility Service
 * Manages WCAG 2.1 AA compliance features
 */
@Injectable({
  providedIn: 'root'
})
export class AccessibilityService {
  // Signals for accessibility settings
  prefersReducedMotion = signal(false);
  prefersDarkMode = signal(false);
  highContrast = signal(false);
  fontSize = signal<'normal' | 'large' | 'extra-large'>('normal');

  constructor() {
    this.initializeAccessibilitySettings();
  }

  /**
   * Initialize accessibility settings based on user preferences
   */
  private initializeAccessibilitySettings(): void {
    if (typeof window === 'undefined') return;

    // Check for prefers-reduced-motion
    const prefersReducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.prefersReducedMotion.set(prefersReducedMotionQuery.matches);
    prefersReducedMotionQuery.addEventListener('change', (e) => {
      this.prefersReducedMotion.set(e.matches);
    });

    // Check for prefers-color-scheme
    const prefersDarkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');
    this.prefersDarkMode.set(prefersDarkModeQuery.matches);
    prefersDarkModeQuery.addEventListener('change', (e) => {
      this.prefersDarkMode.set(e.matches);
    });

    // Check for high contrast
    const highContrastQuery = window.matchMedia('(prefers-contrast: more)');
    this.highContrast.set(highContrastQuery.matches);
    highContrastQuery.addEventListener('change', (e) => {
      this.highContrast.set(e.matches);
    });

    // Load saved preferences from localStorage
    this.loadSavedPreferences();
  }

  /**
   * Load saved accessibility preferences
   */
  private loadSavedPreferences(): void {
    try {
      const saved = localStorage.getItem('a11y-preferences');
      if (saved) {
        const preferences = JSON.parse(saved);
        if (preferences.fontSize) {
          this.fontSize.set(preferences.fontSize);
        }
      }
    } catch (error) {
      console.error('Error loading accessibility preferences:', error);
    }
  }

  /**
   * Save accessibility preferences
   */
  savePreferences(): void {
    try {
      const preferences = {
        fontSize: this.fontSize()
      };
      localStorage.setItem('a11y-preferences', JSON.stringify(preferences));
    } catch (error) {
      console.error('Error saving accessibility preferences:', error);
    }
  }

  /**
   * Set font size
   */
  setFontSize(size: 'normal' | 'large' | 'extra-large'): void {
    this.fontSize.set(size);
    this.applyFontSize(size);
    this.savePreferences();
  }

  /**
   * Apply font size to document
   */
  private applyFontSize(size: 'normal' | 'large' | 'extra-large'): void {
    if (typeof document === 'undefined') return;

    const root = document.documentElement;
    const fontSizeMap = {
      normal: '16px',
      large: '18px',
      'extra-large': '20px'
    };

    root.style.fontSize = fontSizeMap[size];
  }

  /**
   * Announce message to screen readers
   */
  announce(message: string, priority: 'polite' | 'assertive' = 'polite'): void {
    if (typeof document === 'undefined') return;

    const announcement = document.createElement('div');
    announcement.setAttribute('role', 'status');
    announcement.setAttribute('aria-live', priority);
    announcement.setAttribute('aria-atomic', 'true');
    announcement.className = 'sr-only';
    announcement.textContent = message;

    document.body.appendChild(announcement);

    // Remove after announcement
    setTimeout(() => {
      announcement.remove();
    }, 1000);
  }

  /**
   * Focus element with smooth scroll
   */
  focusElement(element: HTMLElement, smooth = true): void {
    if (!element) return;

    if (smooth) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    element.focus();
  }

  /**
   * Get contrast ratio between two colors
   * Returns true if contrast ratio meets WCAG AA standards (4.5:1 for normal text)
   */
  meetsContrastRequirement(
    foreground: string,
    background: string,
    largeText = false
  ): boolean {
    const ratio = this.getContrastRatio(foreground, background);
    const requirement = largeText ? 3 : 4.5;
    return ratio >= requirement;
  }

  /**
   * Calculate contrast ratio between two colors
   */
  private getContrastRatio(color1: string, color2: string): number {
    const lum1 = this.getRelativeLuminance(color1);
    const lum2 = this.getRelativeLuminance(color2);

    const lighter = Math.max(lum1, lum2);
    const darker = Math.min(lum1, lum2);

    return (lighter + 0.05) / (darker + 0.05);
  }

  /**
   * Calculate relative luminance of a color
   */
  private getRelativeLuminance(color: string): number {
    const rgb = this.hexToRgb(color);
    if (!rgb) return 0;

    const [r, g, b] = rgb.map((val) => {
      const v = val / 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });

    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }

  /**
   * Convert hex color to RGB
   */
  private hexToRgb(hex: string): [number, number, number] | null {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? [
          parseInt(result[1], 16),
          parseInt(result[2], 16),
          parseInt(result[3], 16)
        ]
      : null;
  }

  /**
   * Check if animations should be reduced
   */
  shouldReduceMotion(): boolean {
    return this.prefersReducedMotion();
  }

  /**
   * Get animation duration based on user preferences
   */
  getAnimationDuration(normalDuration: number): number {
    return this.shouldReduceMotion() ? 0 : normalDuration;
  }

  /**
   * Skip to main content
   */
  skipToMainContent(): void {
    const mainContent = document.querySelector('main');
    if (mainContent) {
      this.focusElement(mainContent as HTMLElement);
    }
  }
}
