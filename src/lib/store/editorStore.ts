import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { 
  DEFAULT_BOX_STYLE, 
  DEFAULT_CODEBOX_STYLES,
  DEFAULT_USER_PREFERENCES,
} from '../types/editor';

import type { 
  EditorStore, 
  BoxStyleProps,
  CodeBoxStyles,
  ExportFormat 
} from '../types/editor';
import { toPng, toSvg } from 'html-to-image';
import { useEffect } from 'react';

// Helper functions for localStorage operations
const STORAGE_KEYS = {
  EDITOR_STATE: 'codeanimo-editor-state',
  USER_PREFERENCES: 'codeanimo-user-preferences',
};

// Create the store
export const useEditorStore = create<EditorStore>()(
  persist(
    (set, get) => ({
      // Initial state
      language: DEFAULT_USER_PREFERENCES.defaultLanguage,
      theme: DEFAULT_USER_PREFERENCES.defaultTheme,
      codeContent: `function sayHello() {
    console.log("Hello, World!");
}`,
      originalCode: '',
      fileName: null,
      
      // Animation state
      isTypingMode: false,
      animatedCode: '',
      
      // Canvas state
      canvasZoom: 1,
      selectedElement: null,
      
      // Styles
      boxStyle: { ...DEFAULT_BOX_STYLE },
      codeBoxStyles: { ...DEFAULT_CODEBOX_STYLES },
      
      // Meta
      isInitialized: false,
      lastSaved: null,

      // Content actions
      setLanguage: (language: string) => {
        set({ language });
        
        // Add to recent languages
        const currentRecent = get().recentLanguages || [];
        const updatedRecent = [language, ...currentRecent.filter(l => l !== language)].slice(0, 10);
        
        // Update preferences in separate storage
        const preferences = JSON.parse(localStorage.getItem(STORAGE_KEYS.USER_PREFERENCES) || '{}');
        preferences.recentLanguages = updatedRecent;
        localStorage.setItem(STORAGE_KEYS.USER_PREFERENCES, JSON.stringify(preferences));
      },
      
      setTheme: (theme: string) => {
        set({ theme });
        
        // Add to recent themes
        const currentRecent = get().recentThemes || [];
        const updatedRecent = [theme, ...currentRecent.filter(t => t !== theme)].slice(0, 10);
        
        // Update preferences
        const preferences = JSON.parse(localStorage.getItem(STORAGE_KEYS.USER_PREFERENCES) || '{}');
        preferences.recentThemes = updatedRecent;
        localStorage.setItem(STORAGE_KEYS.USER_PREFERENCES, JSON.stringify(preferences));
      },
      
      setCodeContent: (content: string) => {
        set({ codeContent: content, originalCode: content });
      },
      
      setFileName: (name: string | null) => {
        set({ fileName: name });
      },

      // Animation actions
      setIsTypingMode: (mode: boolean) => {
        set({ isTypingMode: mode });
        if (!mode) {
          // Reset animation when exiting typing mode
          set({ animatedCode: '' });
        }
      },
      
      setAnimatedCode: (code: string) => {
        set({ animatedCode: code });
      },
      
      resetAnimation: () => {
        set({ 
          isTypingMode: false, 
          animatedCode: '',
        });
      },

      // Canvas actions
      setCanvasZoom: (zoom: number) => {
        set({ canvasZoom: Math.max(0.25, Math.min(3, zoom)) });
      },
      
      setSelectedElement: (element: string | null) => {
        set({ selectedElement: element });
      },
      
      resetCanvas: () => {
        set({ 
          canvasZoom: 1,
          selectedElement: null,
        });
      },

      // Style actions
      updateBoxStyle: (updates: Partial<BoxStyleProps>) => {
        set((state) => ({
          boxStyle: { ...state.boxStyle, ...updates }
        }));
      },
      
      updateCodeBoxStyles: (updates: Partial<CodeBoxStyles>) => {
        set((state) => ({
          codeBoxStyles: { ...state.codeBoxStyles, ...updates }
        }));
      },
      
      resetStyles: () => {
        set({
          boxStyle: { ...DEFAULT_BOX_STYLE },
          codeBoxStyles: { ...DEFAULT_CODEBOX_STYLES },
        });
      },

      // Export actions
      exportAs: async (format: ExportFormat, options?: any) => {
        const exportElement = document.querySelector('.export-target') as HTMLElement;
        if (!exportElement) {
          console.error('Export target not found');
          return;
        }

        try {
          let dataUrl: string;
          const scale = options?.scale || 2;
          
          if (format === 'png') {
            dataUrl = await toPng(exportElement, {
              cacheBust: true,
              pixelRatio: scale,
              backgroundColor: options?.transparent ? 'transparent' : undefined,
              quality: options?.quality / 100 || 1,
            });
          } else if (format === 'svg') {
            dataUrl = await toSvg(exportElement, {
              cacheBust: true,
              backgroundColor: options?.transparent ? 'transparent' : undefined,
            });
          } else {
            // PDF fallback to PNG
            dataUrl = await toPng(exportElement, {
              cacheBust: true,
              pixelRatio: scale,
            });
          }

          // Download
          const link = document.createElement('a');
          link.download = `code-snippet.${format}`;
          link.href = dataUrl;
          link.click();
          
        } catch (error) {
          console.error('Export failed:', error);
        }
      },

      // Persistence actions
      saveToLocalStorage: () => {
        const state = get();
        const dataToSave = {
          language: state.language,
          theme: state.theme,
          codeContent: state.codeContent,
          fileName: state.fileName,
          canvasZoom: state.canvasZoom,
          boxStyle: state.boxStyle,
          codeBoxStyles: state.codeBoxStyles,
          lastSaved: new Date().toISOString(),
        };
        
        localStorage.setItem(STORAGE_KEYS.EDITOR_STATE, JSON.stringify(dataToSave));
        set({ lastSaved: dataToSave.lastSaved });
      },
      
      loadFromLocalStorage: () => {
        try {
          const savedData = localStorage.getItem(STORAGE_KEYS.EDITOR_STATE);
          if (savedData) {
            const parsed = JSON.parse(savedData);
            set({
              ...parsed,
              isInitialized: true,
            });
          }
        } catch (error) {
          console.error('Failed to load from localStorage:', error);
        }
      },
      
      clearLocalStorage: () => {
        localStorage.removeItem(STORAGE_KEYS.EDITOR_STATE);
        localStorage.removeItem(STORAGE_KEYS.USER_PREFERENCES);
        
        // Reset to defaults
        set({
          language: DEFAULT_USER_PREFERENCES.defaultLanguage,
          theme: DEFAULT_USER_PREFERENCES.defaultTheme,
          codeContent: `function sayHello() {
    console.log("Hello, World!");
}`,
          originalCode: '',
          fileName: null,
          isTypingMode: false,
          animatedCode: '',
          canvasZoom: 1,
          selectedElement: null,
          boxStyle: { ...DEFAULT_BOX_STYLE },
          codeBoxStyles: { ...DEFAULT_CODEBOX_STYLES },
          lastSaved: null,
        });
      },

      // Additional helper properties for preferences
      recentLanguages: [],
      recentThemes: [],
    }),
    {
      name: STORAGE_KEYS.EDITOR_STATE,
      storage: createJSONStorage(() => localStorage),
      // Only persist essential state
      partialize: (state) => ({
        language: state.language,
        theme: state.theme,
        codeContent: state.codeContent,
        fileName: state.fileName,
        canvasZoom: state.canvasZoom,
        boxStyle: state.boxStyle,
        codeBoxStyles: state.codeBoxStyles,
      }),
    }
  )
);

// Separate preferences store for user settings
export const usePreferencesStore = create<{
  preferences: typeof DEFAULT_USER_PREFERENCES;
  updatePreferences: (updates: Partial<typeof DEFAULT_USER_PREFERENCES>) => void;
  resetPreferences: () => void;
}>()(
  persist(
    (set) => ({
      preferences: { ...DEFAULT_USER_PREFERENCES },
      
      updatePreferences: (updates) => {
        set((state) => ({
          preferences: { ...state.preferences, ...updates }
        }));
      },
      
      resetPreferences: () => {
        set({ preferences: { ...DEFAULT_USER_PREFERENCES } });
      },
    }),
    {
      name: STORAGE_KEYS.USER_PREFERENCES,
      storage: createJSONStorage(() => localStorage),
    }
  )
);

// Auto-save hook
export const useAutoSave = () => {
  const saveToLocalStorage = useEditorStore((state) => state.saveToLocalStorage);
  const preferences = usePreferencesStore((state) => state.preferences);

  // Auto-save every 30 seconds if enabled
  useEffect(() => {
    if (!preferences.autoSave) return;

    const interval = setInterval(() => {
      saveToLocalStorage();
    }, 30000);

    return () => clearInterval(interval);
  }, [preferences.autoSave, saveToLocalStorage]);
};