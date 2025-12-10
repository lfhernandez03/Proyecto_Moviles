/**
 * Sistema de colores para modo claro y oscuro
 * Adaptado para la aplicación Monet con soporte completo de accesibilidad
 */

import { Platform } from 'react-native';

const tintColorLight = '#10B981';
const tintColorDark = '#34D399';

export const Colors = {
  light: {
    // Textos
    text: '#1F2937',
    textSecondary: '#6B7280',
    textTertiary: '#9CA3AF',
    
    // Fondos
    background: '#F9FAFB',
    surface: '#FFFFFF',
    surfaceSecondary: '#F3F4F6',
    
    // Bordes y divisores
    border: '#E5E7EB',
    divider: '#F3F4F6',
    
    // Tema principal
    tint: tintColorLight,
    primary: '#10B981',
    primaryLight: '#D1FAE5',
    
    // Colores de acento
    success: '#10B981',
    successLight: '#D1FAE5',
    warning: '#F59E0B',
    warningLight: '#FEF3C7',
    error: '#EF4444',
    errorLight: '#FEE2E2',
    info: '#3B82F6',
    infoLight: '#DBEAFE',
    
    // Iconos y tabs
    icon: '#6B7280',
    tabIconDefault: '#9CA3AF',
    tabIconSelected: tintColorLight,
    
    // Sombras
    shadow: '#000000',
    
    // Campos de entrada
    input: '#FFFFFF',
    inputBorder: '#E5E7EB',
    inputPlaceholder: '#9CA3AF',
  },
  dark: {
    // Textos
    text: '#F9FAFB',
    textSecondary: '#D1D5DB',
    textTertiary: '#9CA3AF',
    
    // Fondos
    background: '#111827',
    surface: '#1F2937',
    surfaceSecondary: '#374151',
    
    // Bordes y divisores
    border: '#374151',
    divider: '#2D3748',
    
    // Tema principal
    tint: tintColorDark,
    primary: '#34D399',
    primaryLight: '#065F46',
    
    // Colores de acento
    success: '#34D399',
    successLight: '#065F46',
    warning: '#FBBF24',
    warningLight: '#78350F',
    error: '#F87171',
    errorLight: '#7F1D1D',
    info: '#60A5FA',
    infoLight: '#1E3A8A',
    
    // Iconos y tabs
    icon: '#9CA3AF',
    tabIconDefault: '#6B7280',
    tabIconSelected: tintColorDark,
    
    // Sombras
    shadow: '#000000',
    
    // Campos de entrada
    input: '#374151',
    inputBorder: '#4B5563',
    inputPlaceholder: '#6B7280',
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
