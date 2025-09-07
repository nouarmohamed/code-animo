import { useState } from "react"
import { Slider } from "./ui/slider"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select"
import * as monaco from "monaco-editor"
import { availableThemes } from "../lib/constents"

const WrapperSidebar = ({ 
  boxStyle, 
  setBoxStyle, 
  language, 
  setLanguage, 
  theme, 
  setTheme 
}) => {
  const [sizeMode, setSizeMode] = useState("fixed")
  const languages = monaco.languages.getLanguages()

  return (
    <aside className="w-80 bg-neutral-900 text-white border-l border-neutral-800 flex flex-col">
      {/* Background Section */}
      <div className="p-6 border-b border-neutral-800">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-5 h-5 bg-green-500 rounded flex items-center justify-center">
            <span className="text-xs text-white">✓</span>
          </div>
          <h2 className="text-lg font-semibold text-white">Background</h2>
        </div>

        {/* Size Mode */}
        <div className="mb-6">
          <Label className="text-sm font-medium text-neutral-300 mb-3 block">Size Mode</Label>
          <div className="flex gap-2">
            <button
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                sizeMode === "fixed" 
                  ? "bg-neutral-700 text-white" 
                  : "bg-neutral-800 text-neutral-400 hover:bg-neutral-700"
              }`}
              onClick={() => setSizeMode("fixed")}
            >
              Fixed
            </button>
            <button
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                sizeMode === "auto" 
                  ? "bg-neutral-700 text-white" 
                  : "bg-neutral-800 text-neutral-400 hover:bg-neutral-700"
              }`}
              onClick={() => setSizeMode("auto")}
            >
              Auto
            </button>
          </div>
          <button className="mt-3 text-xs text-neutral-400 hover:text-white flex items-center gap-1">
            <span>🎛️</span> Presets
          </button>
        </div>

        {/* Dimensions */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <Label className="text-xs text-neutral-400 mb-2 block">W</Label>
            <div className="bg-neutral-800 rounded px-3 py-2 text-sm">
              {boxStyle.width}
            </div>
          </div>
          <div>
            <Label className="text-xs text-neutral-400 mb-2 block">H</Label>
            <div className="bg-neutral-800 rounded px-3 py-2 text-sm">
              {boxStyle.height}
            </div>
          </div>
        </div>

        {/* Fill Section */}
        <div className="mb-6">
          <Label className="text-sm font-medium text-neutral-300 mb-3 block">Fill</Label>
          <div className="flex gap-2 mb-3">
            <button className="w-8 h-8 bg-neutral-800 rounded hover:bg-neutral-700">
              <span className="text-sm">🖌️</span>
            </button>
            <button className="w-8 h-8 bg-neutral-800 rounded hover:bg-neutral-700">
              <span className="text-sm">↗️</span>
            </button>
          </div>
          <div className="flex gap-2">
            <div 
              className="w-12 h-8 rounded border border-neutral-700"
              style={{ backgroundColor: boxStyle.fromColor }}
            />
            <div 
              className="w-12 h-8 rounded border border-neutral-700"
              style={{ backgroundColor: boxStyle.toColor }}
            />
          </div>
          <button className="mt-3 text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1">
            <span>🔗</span> Apply to all Slides
          </button>
        </div>
      </div>

      {/* Controls Section */}
      <div className="p-6 flex-1 space-y-6">
        {/* Language */}
        <div>
          <Label className="text-sm font-medium text-neutral-300 mb-2 block">Language</Label>
          <Select value={language} onValueChange={setLanguage}>
            <SelectTrigger className="w-full bg-neutral-800 border-neutral-700 text-white">
              <SelectValue placeholder="Language" />
            </SelectTrigger>
            <SelectContent className="bg-neutral-800 border-neutral-700">
              {languages.map((lang) => (
                <SelectItem key={lang.id} value={lang.id} className="text-white hover:bg-neutral-700">
                  {lang.id}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Theme */}
        <div>
          <Label className="text-sm font-medium text-neutral-300 mb-2 block">Theme</Label>
          <Select value={theme} onValueChange={setTheme}>
            <SelectTrigger className="w-full bg-neutral-800 border-neutral-700 text-white">
              <SelectValue placeholder="Theme" />
            </SelectTrigger>
            <SelectContent className="bg-neutral-800 border-neutral-700">
              {availableThemes.map((t) => (
                <SelectItem key={t} value={t} className="text-white hover:bg-neutral-700">
                  {t}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Gradient Colors */}
        <div>
          <Label className="text-sm font-medium text-neutral-300 mb-2 block">Gradient From</Label>
          <Input
            type="color"
            value={boxStyle.fromColor}
            onChange={(e) =>
              setBoxStyle({ ...boxStyle, fromColor: e.target.value })
            }
            className="w-full h-10 bg-neutral-800 border-neutral-700"
          />
        </div>

        <div>
          <Label className="text-sm font-medium text-neutral-300 mb-2 block">Gradient To</Label>
          <Input
            type="color"
            value={boxStyle.toColor}
            onChange={(e) =>
              setBoxStyle({ ...boxStyle, toColor: e.target.value })
            }
            className="w-full h-10 bg-neutral-800 border-neutral-700"
          />
        </div>

        {/* Sliders */}
        <div>
          <Label className="text-sm font-medium text-neutral-300 mb-2 block">
            Width ({boxStyle.width}px)
          </Label>
          <Slider
            value={[boxStyle.width]}
            min={400}
            max={1200}
            step={10}
            onValueChange={(val) =>
              setBoxStyle({ ...boxStyle, width: val[0] })
            }
            className="w-full"
          />
        </div>

        <div>
          <Label className="text-sm font-medium text-neutral-300 mb-2 block">
            Height ({boxStyle.height}px)
          </Label>
          <Slider
            value={[boxStyle.height]}
            min={200}
            max={800}
            step={10}
            onValueChange={(val) =>
              setBoxStyle({ ...boxStyle, height: val[0] })
            }
            className="w-full"
          />
        </div>

        <div>
          <Label className="text-sm font-medium text-neutral-300 mb-2 block">
            Border Radius ({boxStyle.borderRadius}px)
          </Label>
          <Slider
            value={[boxStyle.borderRadius]}
            min={0}
            max={64}
            step={2}
            onValueChange={(val) =>
              setBoxStyle({ ...boxStyle, borderRadius: val[0] })
            }
            className="w-full"
          />
        </div>

        {/* Duration */}
        <div className="pt-6 border-t border-neutral-800">
          <Label className="text-sm font-medium text-neutral-300 mb-3 block">Duration</Label>
          <div className="flex items-center gap-2">
            <span className="text-xs text-neutral-400">⏱️</span>
            <span className="text-sm text-white">1</span>
            <span className="text-xs text-neutral-400">s</span>
            <button className="ml-auto text-xs text-neutral-400 hover:text-white">↻</button>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default WrapperSidebar