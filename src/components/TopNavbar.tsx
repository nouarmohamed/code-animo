import { useState, useRef, useEffect } from "react";
import { ChevronDown, Download, Settings, Share, Play, Eye, Keyboard } from "lucide-react";

interface TopNavbarProps {
  onExport: (format: 'png' | 'svg' | 'pdf', scale: number, options?: any) => void;
}

const TopNavbar = ({ onExport }: TopNavbarProps) => {
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [exportFormat, setExportFormat] = useState<'png' | 'svg' | 'pdf'>('png');
  const [exportScale, setExportScale] = useState(2);
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);
  const [exportOptions, setExportOptions] = useState({
    transparent: false,
    quality: 100,
    includeBackground: true,
    optimizeSize: false,
    embedFonts: true,
  });
  
  const exportRef = useRef<HTMLDivElement>(null);
  const advancedRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (exportRef.current && !exportRef.current.contains(event.target as Node)) {
        setIsExportOpen(false);
      }
      if (advancedRef.current && !advancedRef.current.contains(event.target as Node)) {
        setIsAdvancedOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleExport = () => {
    onExport(exportFormat, exportScale, exportOptions);
    setIsExportOpen(false);
  };

  const scales = [
    { value: 1, label: '1x', size: 'Small' },
    { value: 2, label: '2x', size: 'Medium' },
    { value: 4, label: '4x', size: 'Large' },
    { value: 8, label: '8x', size: 'Extra Large' },
  ];

  const formats = [
    { value: 'png', label: 'PNG', desc: 'Best for sharing' },
    { value: 'svg', label: 'SVG', desc: 'Vector format' },
    { value: 'pdf', label: 'PDF', desc: 'Document format' },
  ];

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
      {/* Left Section - Logo and App Name */}
      <a href="/" className="flex items-center gap-3">
        <img
          src="/logo.png" // Place your logo.svg file inside the public folder
          alt="CodeAnimo Logo"
          className="w-18"
        />
        <h2 className="text-2xl font-bold font-Poppins text-dark-800 max-sm:hidden">CodeAnimo</h2>
      </a>

      {/* Center Section - Navigation Items */}
      <div className="flex items-center gap-2">
        <button className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
          <div className="w-5 h-5 bg-purple-100 rounded flex items-center justify-center">
            <div className="w-2 h-2 bg-purple-500 rounded"></div>
          </div>
          <span className="font-medium">Dashboard</span>
        </button>
        
        <button className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
          <div className="w-5 h-5 bg-pink-100 rounded flex items-center justify-center">
            <div className="w-2 h-2 bg-pink-500 rounded"></div>
          </div>
          <span className="font-medium">Theme</span>
        </button>
      </div>

      {/* Right Section - Action Buttons */}
      <div className="flex items-center gap-3">
        {/* Export Button with Dropdown */}
        <div className="relative" ref={exportRef}>
          <button
            onClick={() => setIsExportOpen(!isExportOpen)}
            className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors font-medium"
          >
            <Download className="w-4 h-4" />
            Export
            <ChevronDown className={`w-4 h-4 transition-transform ${isExportOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* Export Dropdown */}
          {isExportOpen && (
            <div className="absolute top-full mt-2 right-0 bg-white border border-gray-200 rounded-xl shadow-xl w-80 z-50">
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-3">Export Options</h3>
                
                {/* Format Selection */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Format</label>
                  <div className="grid grid-cols-3 gap-2">
                    {formats.map((format) => (
                      <button
                        key={format.value}
                        onClick={() => setExportFormat(format.value as 'png' | 'svg' | 'pdf')}
                        className={`p-3 rounded-lg border-2 transition-all ${
                          exportFormat === format.value
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="font-medium text-sm">{format.label}</div>
                        <div className="text-xs text-gray-500">{format.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Scale Selection */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Size</label>
                  <div className="grid grid-cols-4 gap-2">
                    {scales.map((scale) => (
                      <button
                        key={scale.value}
                        onClick={() => setExportScale(scale.value)}
                        className={`p-2 rounded-lg border-2 transition-all ${
                          exportScale === scale.value
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="font-bold text-sm">{scale.label}</div>
                        <div className="text-xs text-gray-500">{scale.size}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Advanced Options Toggle */}
                <div className="relative" ref={advancedRef}>
                  <button
                    onClick={() => setIsAdvancedOpen(!isAdvancedOpen)}
                    className="flex items-center justify-between w-full p-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg"
                  >
                    <span className="flex items-center gap-2">
                      <Settings className="w-4 h-4" />
                      Advanced Options
                    </span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${isAdvancedOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isAdvancedOpen && (
                    <div className="mt-2 p-3 bg-gray-50 rounded-lg space-y-3">
                      <div className="flex items-center justify-between">
                        <label className="text-sm text-gray-700">Transparent background</label>
                        <input
                          type="checkbox"
                          checked={exportOptions.transparent}
                          onChange={(e) => setExportOptions(prev => ({ ...prev, transparent: e.target.checked }))}
                          className="w-4 h-4 text-blue-600 rounded"
                        />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <label className="text-sm text-gray-700">Include background</label>
                        <input
                          type="checkbox"
                          checked={exportOptions.includeBackground}
                          onChange={(e) => setExportOptions(prev => ({ ...prev, includeBackground: e.target.checked }))}
                          className="w-4 h-4 text-blue-600 rounded"
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <label className="text-sm text-gray-700">Optimize size</label>
                        <input
                          type="checkbox"
                          checked={exportOptions.optimizeSize}
                          onChange={(e) => setExportOptions(prev => ({ ...prev, optimizeSize: e.target.checked }))}
                          className="w-4 h-4 text-blue-600 rounded"
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <label className="text-sm text-gray-700">Embed fonts</label>
                        <input
                          type="checkbox"
                          checked={exportOptions.embedFonts}
                          onChange={(e) => setExportOptions(prev => ({ ...prev, embedFonts: e.target.checked }))}
                          className="w-4 h-4 text-blue-600 rounded"
                        />
                      </div>

                      <div>
                        <label className="block text-sm text-gray-700 mb-1">Quality ({exportOptions.quality}%)</label>
                        <input
                          type="range"
                          min="1"
                          max="100"
                          value={exportOptions.quality}
                          onChange={(e) => setExportOptions(prev => ({ ...prev, quality: parseInt(e.target.value) }))}
                          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Export Button */}
                <button
                  onClick={handleExport}
                  className="w-full mt-4 bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg font-medium transition-colors"
                >
                  Export as {exportFormat.toUpperCase()}
                </button>
              </div>
            </div>
          )}
        </div>

        <button className="flex items-center gap-2 bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-lg transition-colors font-medium">
          <Share className="w-4 h-4" />
          Share
        </button>

        <button className="flex items-center gap-2 bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg transition-colors font-medium">
          <Play className="w-4 h-4" />
          Present
        </button>

        <button className="flex items-center gap-2 bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-lg transition-colors font-medium">
          <div className="w-4 h-4 flex items-center justify-center">⭐</div>
          Upgrade
        </button>

        <button className="flex items-center gap-2 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
          <Keyboard className="w-4 h-4" />
          Shortcuts
        </button>

        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
          A
        </div>
      </div>
    </nav>
  );
};

export default TopNavbar;