import {toPng, toSvg} from "html-to-image";
import { useEffect, useRef, useState } from "react";
import { Rnd } from "react-rnd";
import Editor from '@monaco-editor/react';
import { createHighlighter } from "shiki";
import { shikiToMonaco } from "@shikijs/monaco";
import * as monaco from "monaco-editor";
import { cn } from "../lib/utils";

type DownloadType = "png" | "svg";
interface Props {
    language?: string
    theme?: string
}
const CodeBox = ({language = "javascript", theme = "github-dark-dimmed"}: Props) => {
    const [editorInstance, setEditorInstance] = useState<monaco.editor.IStandaloneCodeEditor | null>(null);
    const [format, setFormat] = useState<DownloadType>('svg')
    const selectRef = useRef(null);
    const [fileName, setFileName] = useState<string>();
    const [editingName, setEditingName] = useState(false);
    const [bgThemeColor, setBgThemeColor] = useState('#000000');
    const [isHighlighterReady, setIsHighlighterReady] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    
    // تحديث اللغة عند تغيير البروبس
    useEffect(() => {
        if (editorInstance && language && isHighlighterReady) {
            const model = editorInstance.getModel();
            if (model) {
                monaco.editor.setModelLanguage(model, language);
            }
        }
    }, [language, editorInstance, isHighlighterReady]);
    
    // تحديث الثيم عند تغيير البروبس
    useEffect(() => {
        if (theme && isHighlighterReady) {
            monaco.editor.setTheme(theme);
        }
    }, [theme]);
    
    const handleButtonClick = () => {
        downloadImage(format);
    };
    
    const handleArrowClick = () => {
        selectRef.current?.focus();
        selectRef.current?.click();
    };
    
    const handleEditorWillMount = async (monacoInstance: typeof monaco) => {
        try {
            const highlighter = await createHighlighter({
                themes: [theme], 
                langs: [language]
            });
            shikiToMonaco(highlighter, monacoInstance);
            setIsHighlighterReady(true);
        } catch (error) {
            console.error("Error loading highlighter:", error);
        }
    };

    const downloadImage = async (format: DownloadType) => {
        if (!ref.current) return;

        try {
        if (format === "png") {
            const dataUrl = await toPng(ref.current, {
            cacheBust: true,
            pixelRatio: 2,
            });
            const link = document.createElement("a");
            link.download = `${fileName || 'my-code'}.png`;
            link.href = dataUrl;
            link.click();
        } 
        else if (format === "svg") {
            const dataUrl = await toSvg(ref.current, {
            cacheBust: true,
            });
            const link = document.createElement("a");
            link.download = `${fileName || 'my-code'}.svg`;
            link.href = dataUrl;
            link.click();
        }
        } catch (error) {
        console.error("خطأ أثناء التحميل:", error);
        }
    };

    // دالة للحصول على امتداد الملف حسب اللغة
    const getFileExtension = (lang: string) => {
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

    return (
        <section className="flex justify-center items-center h-screen w-dvw overflow-x-hidden">
            <div className="relative bg-gradient-to-r from-[#F7CD69] to-[#FCA87F] w-2xl h-120">
                <Rnd
                  default={{
                      x: (672-450) / 2,
                      y: (480-220) / 2,
                      width: 450,
                      height: 220,
                  }}
                  enableResizing={true}
                  dragHandleClassName="drag-handle"
                  style={{
                  borderRadius: "16px",
                  overflow: "hidden",
                  transform: "translate(-50%, -50%)"
                  }}
                >
                <div ref={ref} className="rounded-2xl overflow-hidden h-full shadow-lg group">
                    <div className="drag-handle flex gap-3 bg-[#2F343A] rounded-t-2xl h-17 items-center px-5">
                        <div className="rounded-full h-5 w-5 bg-[#FF5F57]"></div>
                        <div className="rounded-full h-5 w-5 bg-[#FEBC2E]"></div>
                        <div className="rounded-full h-5 w-5 bg-[#28C840]"></div>
                        <button
                            className={cn(
                                `bg-black`,
                                "p-2 cursor-pointer rounded-full transition-all duration-300 ease-in-out text-7xl opacity-0 group-hover:opacity-100"
                            )}
                            onClick={() => setEditingName(true)}
                        >
                            <img src="/icons/plus.svg" alt="Add file" className="w-5" />                                      
                        </button>
                    </div>
                    {editingName ? (
                        <input
                            className="bg-transparent text-gray-300 font-mono px-2 outline-none"
                            placeholder={`untitled.${getFileExtension(language)}`}
                            defaultValue={fileName}
                            onBlur={(e) => { 
                                setFileName(e.target.value || `untitled.${getFileExtension(language)}`); 
                                setEditingName(false); 
                            }}
                            onKeyDown={(e) => { 
                                if (e.key === "Enter") { 
                                    setFileName((e.target as HTMLInputElement).value || `untitled.${getFileExtension(language)}`); 
                                    setEditingName(false); 
                                }
                            }}
                            autoFocus
                        />
                    ) : (
                        <div onClick={() => setEditingName(true)} className="absolute left-1/2 transform -translate-x-1/2 text-gray-300 font-mono cursor-text">
                            {fileName || `untitled.${getFileExtension(language)}`}
                        </div>
                    )}

                    <Editor
                        theme={theme}
                        language={language}
                        defaultValue={`function sayHello() {
    console.log("Hello, World!");
}`}
                        beforeMount={handleEditorWillMount}
                        onMount={(editor) => {
                            setEditorInstance(editor);
                            // تطبيق الثيم بعد التحميل مباشرة
                            if (isHighlighterReady) {
                                monaco.editor.setTheme(theme);
                            }
                        }}
                        options={{
                            minimap: { enabled: false },
                            scrollbar: {
                                vertical: 'hidden',
                                horizontal: 'hidden',
                                handleMouseWheel: false,
                                verticalScrollbarSize: 0,
                                horizontalScrollbarSize: 0
                            },
                            lineNumbers: 'off',
                            scrollBeyondLastLine: false,
                            readOnly: false,
                            padding: { top: 20, bottom: 20 },
                            fontSize: 20,
                            fontFamily: 'Fira Code, monospace',
                            wordWrap: 'on',
                            renderLineHighlight: "none",
                            guides: {
                                bracketPairs: false,
                                bracketPairsHorizontal: false,
                                indentation: false
                            }
                        }}
                    />
                </div>
                </Rnd>
            </div>
            {/* زر التحميل مع القائمة */}
            <div style={{ display: "inline-block", position: "relative", fontFamily: "Arial" }}>
                <button
                    onClick={handleButtonClick}
                    style={{
                    backgroundColor: "#6b46c1",
                    color: "white",
                    border: "none",
                    padding: "8px 12px",
                    borderRadius: "4px",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    userSelect: "none",
                    position: "relative",
                    fontWeight: "bold",
                    fontSize: "14px",
                    }}
                >
                    Download as <span className="capitalize">{format.toUpperCase()}</span>
                    <span
                    onClick={(e) => {
                        e.stopPropagation();
                        handleArrowClick();
                    }}
                    style={{
                        width: 0,
                        height: 0,
                        borderLeft: "6px solid transparent",
                        borderRight: "6px solid transparent",
                        borderTop: "6px solid white",
                        cursor: "pointer",
                    }}
                    aria-hidden="true"
                    />
                </button>

                <select
                    ref={selectRef}
                    value={format}
                    onChange={(e) => setFormat(e.target.value as DownloadType)}
                    style={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    opacity: 0,
                    pointerEvents: "none",
                    width: "100%",
                    height: "100%",
                    }}
                >
                    <option value="png">PNG</option>
                    <option value="svg">SVG</option>
                </select>
            </div>
        </section>
    );
}

export default CodeBox;