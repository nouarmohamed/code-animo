import { useEffect } from "react";
import { useEditorStore } from "../store/editorStore";

// hooks/useLocalStorage.ts
export const useLocalStorageSync = () => {
  const { saveToLocalStorage, loadFromLocalStorage } = useEditorStore();
  
  useEffect(() => {
    // Load on app start
    loadFromLocalStorage();
    
    // Save on page unload
    const handleBeforeUnload = () => {
      saveToLocalStorage();
    };
    
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, []);
};