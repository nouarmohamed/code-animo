import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const getFileExtension = (lang: string) => {
  const extensions: {[key: string]: string} = {
    'javascript': 'js',
    'typescript': 'ts',
    'python': 'py',
    'java': 'java',
    'cpp': 'cpp',
    'csharp': 'cs',
    'go': 'go',
    'rust': 'rs',
    'php': 'php',
    'ruby': 'rb',
    'swift': 'swift',
    'kotlin': 'kt',
    'html': 'html',
    'css': 'css',
    'scss': 'scss',
    'sass': 'sass',
    'json': 'json'
  };
  return extensions[lang] || 'txt';
};

export const getFileIcon: Record<string, string> = {
  js: "/icons/js.svg",
  ts: "/icons/ts.svg",
  jsx: "/icons/react.svg",
  tsx: "/icons/reactts.svg",
  css: "/icons/css.svg",
  html: "/icons/html.svg",
  json: "/icons/json.svg",
  py: "/icons/py.svg",
  java: "/icons/java.svg",
  cpp: "/icons/cpp.svg",

};

export const getExtensionFromFilename = (filename: string): string => {
  if (!filename) return '';
  const parts = filename.split('.');
  return parts.length > 1 ? parts.pop()!.toLowerCase() : '';
};