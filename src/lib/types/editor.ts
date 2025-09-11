// Base types
export type GradientType = "linear" | "radial" | "conic" | "solid" | "transparent";
export type AlignType = "left" | "center" | "right";
export type VerticalAlignType = "top" | "center" | "bottom";
export type ExportFormat = "png" | "svg" | "pdf";

// Box style configuration
export interface BoxStyleProps {
  fromColor: string;
  toColor: string;
  width: number;
  height: number;
  borderRadius: number;
  x: number;
  y: number;
  rotation: number;
  gradientType: GradientType;
  gradientAngle: number;
  gradientPosition: string;
}

// Traffic light colors
export interface TrafficLightColors {
  red: string;
  yellow: string;
  green: string;
}

// Code box styling options
export interface CodeBoxStyles {
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  scale: number;
  shadowX: number;
  shadowY: number;
  paddingTop: number;
  paddingRight: number;
  paddingBottom: number;
  paddingLeft: number;
  opacity: number;
  borderWidth: number;
  borderColor: string;
  alignX: AlignType;
  alignY: VerticalAlignType;
  autoWidth: boolean;
  autoHeight: boolean;
  headerBackgroundColor: string;
  headerTextColor: string;
  showTrafficLights: boolean;
  trafficLightColors: TrafficLightColors;
}

// Editor state
export interface EditorState {
  // Editor content
  language: string;
  theme: string;
  codeContent: string;
  originalCode: string;
  fileName: string | null;
  
  // Animation
  isTypingMode: boolean;
  animatedCode: string;
  
  // Canvas settings
  canvasZoom: number;
  selectedElement: string | null;
  
  // Styles
  boxStyle: BoxStyleProps;
  codeBoxStyles: CodeBoxStyles;
}

// User preferences
export interface UserPreferences {
  // Default values
  defaultLanguage: string;
  defaultTheme: string;
  defaultBoxStyle: Partial<BoxStyleProps>;
  defaultCodeBoxStyles: Partial<CodeBoxStyles>;
  
  // UI preferences
  showTrafficLights: boolean;
  autoSave: boolean;
  exportQuality: number;
  
  // Recent choices
  recentLanguages: string[];
  recentThemes: string[];
}

// Store actions
export interface EditorActions {
  // Content actions
  setLanguage: (language: string) => void;
  setTheme: (theme: string) => void;
  setCodeContent: (content: string) => void;
  setFileName: (name: string | null) => void;
  
  // Animation actions
  setIsTypingMode: (mode: boolean) => void;
  setAnimatedCode: (code: string) => void;
  resetAnimation: () => void;
  
  // Canvas actions
  setCanvasZoom: (zoom: number) => void;
  setSelectedElement: (element: string | null) => void;
  resetCanvas: () => void;
  
  // Style actions
  updateBoxStyle: (updates: Partial<BoxStyleProps>) => void;
  updateCodeBoxStyles: (updates: Partial<CodeBoxStyles>) => void;
  resetStyles: () => void;
  
  // Export actions
  exportAs: (format: ExportFormat, options?: any) => Promise<void>;
  
  // Persistence actions
  saveToLocalStorage: () => void;
  loadFromLocalStorage: () => void;
  clearLocalStorage: () => void;
}

// Combined store type
export interface EditorStore extends EditorState, EditorActions {
  // Meta
  isInitialized: boolean;
  lastSaved: string | null;
}

// Component props types
export interface CodeBoxProps {
  language?: string;
  theme?: string;
  boxStyle: BoxStyleProps;
  onSelect: () => void;
  onUnSelect: () => void;
  isSelected: boolean;
  codeBoxStyles: CodeBoxStyles;
  setCodeBoxStyles: (styles: CodeBoxStyles) => void;
  animatedCode?: string;
  isTypingMode?: boolean;
  onCodeChange?: (code: string) => void;
  setBackgroundBoxStyles?: (styles: any) => void;
}

export interface SidebarProps {
  boxStyle: BoxStyleProps;
  setBoxStyle: (style: BoxStyleProps) => void;
  language: string;
  setLanguage: (language: string) => void;
  theme: string;
  setTheme: (theme: string) => void;
}

export interface CodeBoxSidebarProps {
  codeBoxStyles: CodeBoxStyles;
  setCodeBoxStyles: (styles: CodeBoxStyles) => void;
  onBackToBackground: () => void;
  originalCode: string;
  animatedCode: string;
  setAnimatedCode: (code: string) => void;
  isTypingMode: boolean;
  setIsTypingMode: (value: boolean) => void;
}

export interface TypingAnimationProps {
  originalCode: string;
  onAnimatedCodeChange: (code: string) => void;
  isAnimating: boolean;
  setIsAnimating: (value: boolean) => void;
}

// Default values
export const DEFAULT_BOX_STYLE: BoxStyleProps = {
  fromColor: "#F7CD69",
  toColor: "#FCA87F",
  width: 816,
  height: 565,
  borderRadius: 24,
  x: 100,
  y: 100,
  rotation: 0,
  gradientType: "linear",
  gradientAngle: 45,
  gradientPosition: "center",
};

export const DEFAULT_CODEBOX_STYLES: CodeBoxStyles = {
  x: 245.14,
  y: 152,
  width: 450,
  height: 220,
  rotation: 0,
  scale: 100,
  shadowX: 20,
  shadowY: 20,
  paddingTop: 21,
  paddingRight: 21,
  paddingBottom: 21,
  paddingLeft: 21,
  opacity: 100,
  borderWidth: 0,
  borderColor: "#ffffff",
  alignX: "center",
  alignY: "center",
  autoWidth: false,
  autoHeight: false,
  headerBackgroundColor: "#2F343A",
  headerTextColor: "#FFFFFF",
  showTrafficLights: true,
  trafficLightColors: {
    red: "#FF5F57",
    yellow: "#FEBC2E",
    green: "#28C840",
  },
};

export const DEFAULT_USER_PREFERENCES: UserPreferences = {
  defaultLanguage: "javascript",
  defaultTheme: "github-dark-dimmed",
  defaultBoxStyle: {},
  defaultCodeBoxStyles: {},
  showTrafficLights: true,
  autoSave: true,
  exportQuality: 100,
  recentLanguages: [],
  recentThemes: [],
};