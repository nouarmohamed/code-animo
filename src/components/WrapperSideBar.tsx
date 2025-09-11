import { useState } from 'react'
import { Slider } from './ui/slider'
import { Input } from './ui/input'
import { Label } from './ui/label'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from './ui/select'
import { availableLanguages, availableThemes } from '../lib/constents'

const WrapperSidebar = ({
    boxStyle,
    setBoxStyle,
    language,
    setLanguage,
    theme,
    setTheme,
}) => {
    const [sizeMode, setSizeMode] = useState('fixed')
    return (
        <aside className="w-72 bg-neutral-900 text-white border-l border-neutral-800 flex flex-col">
            {/* Background Section */}
            <div className="p-5 border-b border-neutral-800">
                <div className="flex items-center gap-2 mb-5">
                    <div className="w-5 h-5 bg-green-500 rounded flex items-center justify-center">
                        <span className="text-xs text-white">✓</span>
                    </div>
                    <h2 className="text-lg font-semibold text-white">
                        Background
                    </h2>
                </div>

                {/* Size Mode */}
                <div className="mb-5">
                    <Label className="text-sm font-medium text-neutral-300 mb-3 block">
                        Size Mode
                    </Label>
                    <div className="flex gap-2">
                        <button
                            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                sizeMode === 'fixed'
                                    ? 'bg-neutral-700 text-white'
                                    : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
                            }`}
                            onClick={() => setSizeMode('fixed')}
                        >
                            Fixed
                        </button>
                        <button
                            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                sizeMode === 'auto'
                                    ? 'bg-neutral-700 text-white'
                                    : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
                            }`}
                            onClick={() => setSizeMode('auto')}
                        >
                            Auto
                        </button>
                    </div>
                </div>

                {/* Position */}
                <div className="grid grid-cols-2 gap-3 mb-5">
                    <div>
                        <Label className="text-xs text-neutral-400 mb-2 block">
                            X
                        </Label>
                        <Input
                            type="number"
                            value={boxStyle.x || 0}
                            onChange={(e) =>
                                setBoxStyle({
                                    ...boxStyle,
                                    x: parseInt(e.target.value) || 0,
                                })
                            }
                            className="w-full h-8 bg-neutral-800 border-neutral-700 text-white text-sm px-2"
                        />
                    </div>
                    <div>
                        <Label className="text-xs text-neutral-400 mb-2 block">
                            Y
                        </Label>
                        <Input
                            type="number"
                            value={boxStyle.y || 0}
                            onChange={(e) =>
                                setBoxStyle({
                                    ...boxStyle,
                                    y: parseInt(e.target.value) || 0,
                                })
                            }
                            className="w-full h-8 bg-neutral-800 border-neutral-700 text-white text-sm px-2"
                        />
                    </div>
                </div>

                {/* Dimensions */}
                <div className="grid grid-cols-2 gap-3 mb-5">
                    <div>
                        <Label className="text-xs text-neutral-400 mb-2 block">
                            W
                        </Label>
                        <Input
                            type="number"
                            value={boxStyle.width}
                            onChange={(e) =>
                                setBoxStyle({
                                    ...boxStyle,
                                    width: parseInt(e.target.value) || 400,
                                })
                            }
                            className="w-full h-8 bg-neutral-800 border-neutral-700 text-white text-sm px-2"
                        />
                    </div>
                    <div>
                        <Label className="text-xs text-neutral-400 mb-2 block">
                            H
                        </Label>
                        <Input
                            type="number"
                            value={boxStyle.height}
                            onChange={(e) =>
                                setBoxStyle({
                                    ...boxStyle,
                                    height: parseInt(e.target.value) || 200,
                                })
                            }
                            className="w-full h-8 bg-neutral-800 border-neutral-700 text-white text-sm px-2"
                        />
                    </div>
                </div>

                {/* Fill Section */}
                <div className="mb-5">
                    <Label className="text-sm font-medium text-neutral-300 mb-3 block">
                        Fill
                    </Label>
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
                </div>
            </div>
            {/* Gradient Type Section - أضف بعد Fill Section */}
            <div className="mb-5">
                <Label className="text-sm font-medium text-neutral-300 mb-3 block">
                    Background Type
                </Label>
                <div className="grid grid-cols-2 gap-2 mb-3">
                    <button
                        className={`px-3 py-2 rounded-md text-sm transition-colors ${
                            boxStyle.gradientType === 'linear'
                                ? 'bg-neutral-700 text-white'
                                : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
                        }`}
                        onClick={() =>
                            setBoxStyle({ ...boxStyle, gradientType: 'linear' })
                        }
                    >
                        Linear
                    </button>
                    <button
                        className={`px-3 py-2 rounded-md text-sm transition-colors ${
                            boxStyle.gradientType === 'radial'
                                ? 'bg-neutral-700 text-white'
                                : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
                        }`}
                        onClick={() =>
                            setBoxStyle({ ...boxStyle, gradientType: 'radial' })
                        }
                    >
                        Radial
                    </button>
                    <button
                        className={`px-3 py-2 rounded-md text-sm transition-colors ${
                            boxStyle.gradientType === 'solid'
                                ? 'bg-neutral-700 text-white'
                                : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
                        }`}
                        onClick={() =>
                            setBoxStyle({ ...boxStyle, gradientType: 'solid' })
                        }
                    >
                        Solid
                    </button>
                    <button
                        className={`px-3 py-2 rounded-md text-sm transition-colors ${
                            boxStyle.gradientType === 'transparent'
                                ? 'bg-neutral-700 text-white'
                                : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
                        }`}
                        onClick={() =>
                            setBoxStyle({
                                ...boxStyle,
                                gradientType: 'transparent',
                            })
                        }
                    >
                        Transparent
                    </button>
                    <button
  className={`px-3 py-2 rounded-md text-sm transition-colors ${
    boxStyle.gradientType === "conic" 
      ? "bg-neutral-700 text-white" 
      : "bg-neutral-800 text-neutral-400 hover:bg-neutral-700"
  }`}
  onClick={() => setBoxStyle({ ...boxStyle, gradientType: "conic" })}
>
  Conic
</button>
                </div>
            </div>
            {/* Gradient Angle - أظهر فقط للخطي */}
            {boxStyle.gradientType === 'linear' && (
                <div className="mb-5">
                    <Label className="text-sm font-medium text-neutral-300 mb-2 block">
                        Gradient Angle ({boxStyle.gradientAngle}°)
                    </Label>
                    <Slider
                        value={[boxStyle.gradientAngle]}
                        min={0}
                        max={360}
                        step={1}
                        onValueChange={(val) =>
                            setBoxStyle({ ...boxStyle, gradientAngle: val[0] })
                        }
                        className="w-full"
                    />
                </div>
            )}

            {/* Gradient Position - أظهر فقط للدائري */}
            {boxStyle.gradientType === 'radial' && (
                <div className="mb-5">
                    <Label className="text-sm font-medium text-neutral-300 mb-2 block">
                        Position
                    </Label>
                    <Select
                        value={boxStyle.gradientPosition}
                        onValueChange={(value) =>
                            setBoxStyle({
                                ...boxStyle,
                                gradientPosition: value,
                            })
                        }
                    >
                        <SelectTrigger className="w-full bg-neutral-800 border-neutral-700 text-white">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-neutral-800 border-neutral-700">
                            <SelectItem
                                value="center"
                                className="text-white hover:bg-neutral-700"
                            >
                                Center
                            </SelectItem>
                            <SelectItem
                                value="top"
                                className="text-white hover:bg-neutral-700"
                            >
                                Top
                            </SelectItem>
                            <SelectItem
                                value="bottom"
                                className="text-white hover:bg-neutral-700"
                            >
                                Bottom
                            </SelectItem>
                            <SelectItem
                                value="left"
                                className="text-white hover:bg-neutral-700"
                            >
                                Left
                            </SelectItem>
                            <SelectItem
                                value="right"
                                className="text-white hover:bg-neutral-700"
                            >
                                Right
                            </SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            )}

            {/* Controls Section */}
            <div className="p-5 flex-1 space-y-5 overflow-y-auto">
                {/* Language */}
                <div>
                    <Label className="text-sm font-medium text-neutral-300 mb-2 block">
                        Language
                    </Label>
                    <Select value={language} onValueChange={setLanguage}>
                        <SelectTrigger className="w-full bg-neutral-800 border-neutral-700 text-white">
                            <SelectValue placeholder="Language" />
                        </SelectTrigger>
                        <SelectContent className="bg-neutral-800 border-neutral-700">
                            {availableLanguages.map((lang, i) => (
                                <SelectItem
                                    key={i}
                                    value={lang}
                                    className="text-white hover:bg-neutral-700"
                                >
                                    {lang}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                {/* Theme */}
                <div>
                    <Label className="text-sm font-medium text-neutral-300 mb-2 block">
                        Theme
                    </Label>
                    <Select value={theme} onValueChange={setTheme}>
                        <SelectTrigger className="w-full bg-neutral-800 border-neutral-700 text-white">
                            <SelectValue placeholder="Theme" />
                        </SelectTrigger>
                        <SelectContent className="bg-neutral-800 border-neutral-700">
                            {availableThemes.map((t) => (
                                <SelectItem
                                    key={t}
                                    value={t}
                                    className="text-white hover:bg-neutral-700"
                                >
                                    {t}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                {/* Gradient Colors */}
                <div>
                    <Label className="text-sm font-medium text-neutral-300 mb-2 block">
                        Gradient From
                    </Label>
                    <Input
                        type="color"
                        value={boxStyle.fromColor}
                        onChange={(e) =>
                            setBoxStyle({
                                ...boxStyle,
                                fromColor: e.target.value,
                            })
                        }
                        className="w-full h-10 bg-neutral-800 border-neutral-700"
                    />
                </div>

                <div>
                    <Label className="text-sm font-medium text-neutral-300 mb-2 block">
                        Gradient To
                    </Label>
                    <Input
                        type="color"
                        value={boxStyle.toColor}
                        onChange={(e) =>
                            setBoxStyle({
                                ...boxStyle,
                                toColor: e.target.value,
                            })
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

                {/* Position Sliders */}
                <div>
                    <Label className="text-sm font-medium text-neutral-300 mb-2 block">
                        X Position ({boxStyle.x || 0}px)
                    </Label>
                    <Slider
                        value={[boxStyle.x || 0]}
                        min={-200}
                        max={800}
                        step={5}
                        onValueChange={(val) =>
                            setBoxStyle({ ...boxStyle, x: val[0] })
                        }
                        className="w-full"
                    />
                </div>

                <div>
                    <Label className="text-sm font-medium text-neutral-300 mb-2 block">
                        Y Position ({boxStyle.y || 0}px)
                    </Label>
                    <Slider
                        value={[boxStyle.y || 0]}
                        min={-200}
                        max={600}
                        step={5}
                        onValueChange={(val) =>
                            setBoxStyle({ ...boxStyle, y: val[0] })
                        }
                        className="w-full"
                    />
                </div>

                {/* Rotation */}
                <div>
                    <Label className="text-sm font-medium text-neutral-300 mb-2 block">
                        Rotation ({boxStyle.rotation || 0}°)
                    </Label>
                    <Slider
                        value={[boxStyle.rotation || 0]}
                        min={-180}
                        max={180}
                        step={1}
                        onValueChange={(val) =>
                            setBoxStyle({ ...boxStyle, rotation: val[0] })
                        }
                        className="w-full"
                    />
                    <div className="flex justify-center mt-2">
                        <button
                            onClick={() =>
                                setBoxStyle({ ...boxStyle, rotation: 0 })
                            }
                            className="text-xs text-neutral-400 hover:text-white px-2 py-1 rounded bg-neutral-800 hover:bg-neutral-700"
                        >
                            Reset
                        </button>
                    </div>
                </div>

                {/* Reset All Button */}
                <div className="pt-4 border-t border-neutral-800">
                    <button
                        onClick={() =>
                            setBoxStyle({
                                ...boxStyle,
                                x: 100,
                                y: 100,
                                rotation: 0,
                                width: 816,
                                height: 565,
                                borderRadius: 24,
                            })
                        }
                        className="w-full text-sm text-neutral-400 hover:text-white px-3 py-2 rounded bg-neutral-800 hover:bg-neutral-700 transition-colors"
                    >
                        Reset Position & Size
                    </button>
                </div>
            </div>
        </aside>
    )
}

export default WrapperSidebar
