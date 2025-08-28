'use client';

import { useState } from 'react';
import { BollingerSettingsState } from '../../app/page';
import { LineStyle } from 'klinecharts';

interface BollingerSettingsProps {
  settings: BollingerSettingsState;
  setSettings: (settings: BollingerSettingsState) => void;
}

export default function BollingerSettings({ settings, setSettings }: BollingerSettingsProps) {
  const [activeTab, setActiveTab] = useState('inputs');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : type === 'number' ? +value : value;
    const keys = name.split('.');

    if (keys.length === 1) {
      setSettings({ ...settings, [name]: val });
    } else if (keys[0] === 'styles') {
      const [, styleGroup, styleKey] = keys;
      
      if (styleGroup === 'upper' && styleKey === 'color') {
        setSettings({
          ...settings,
          styles: {
            ...settings.styles,
            upper: { ...settings.styles.upper, color: val as string },
            lower: { ...settings.styles.lower, color: val as string },
          },
        });
      } else {
        setSettings({
          ...settings,
          styles: {
            ...settings.styles,
            [styleGroup]: {
              ...settings.styles[styleGroup as keyof typeof settings.styles],
              [styleKey]: val,
            },
          },
        });
      }
    }
  };

  return (
    <div className="bg-gray-800 text-white rounded-lg shadow-lg p-4">
      <div className="flex border-b border-gray-700">
        <button
          className={`px-4 py-2 ${activeTab === 'inputs' ? 'border-b-2 border-blue-500' : ''}`}
          onClick={() => setActiveTab('inputs')}
        >
          Inputs
        </button>
        <button
          className={`px-4 py-2 ${activeTab === 'style' ? 'border-b-2 border-blue-500' : ''}`}
          onClick={() => setActiveTab('style')}
        >
          Style
        </button>
      </div>
      <div className="pt-4">
        {activeTab === 'inputs' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium">Length</label>
              <input
                type="number"
                name="length"
                value={settings.length}
                onChange={handleInputChange}
                className="w-full bg-gray-700 border border-gray-600 rounded-md p-2 mt-1"
              />
            </div>
            <div>
              <label className="block text-sm font-medium">StdDev Multiplier</label>
              <input
                type="number"
                name="multiplier"
                value={settings.multiplier}
                onChange={handleInputChange}
                className="w-full bg-gray-700 border border-gray-600 rounded-md p-2 mt-1"
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Offset</label>
              <input
                type="number"
                name="offset"
                value={settings.offset}
                onChange={handleInputChange}
                className="w-full bg-gray-700 border border-gray-600 rounded-md p-2 mt-1"
              />
            </div>
          </div>
        )}
        {activeTab === 'style' && (() => {
          const basisColor = settings.styles.basis.color as string;
          const upperColor = settings.styles.upper.color as string;
          const basisStyle = settings.styles.basis.style as LineStyle['style'];
          const basisLineWidth = settings.styles.basis.lineWidth as number;
          const areaColor = (settings.styles.area.color as string)?.match(/, (.*)\)/)?.[1] || '0.2';

          return (
            <div className="space-y-4">
              <div>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="visible"
                    checked={settings.visible}
                    onChange={handleInputChange}
                    className="mr-2"
                  />
                  Visible
                </label>
              </div>
              <div>
                <label className="block text-sm font-medium">Basis Line Color</label>
                <input
                  type="color"
                  name="styles.basis.color"
                  value={basisColor}
                  onChange={handleInputChange}
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Upper/Lower Line Color</label>
                <input
                  type="color"
                  name="styles.upper.color"
                  value={upperColor}
                  onChange={handleInputChange}
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Line Style</label>
                <select
                  name="styles.basis.style"
                  value={basisStyle}
                  onChange={(e) => {
                    const newStyle = e.target.value as LineStyle['style'];
                    setSettings({
                      ...settings,
                      styles: {
                        ...settings.styles,
                        basis: { ...settings.styles.basis, style: newStyle },
                        upper: { ...settings.styles.upper, style: newStyle },
                        lower: { ...settings.styles.lower, style: newStyle },
                      }
                    })
                  }}
                  className="w-full bg-gray-700 border border-gray-600 rounded-md p-2 mt-1"
                >
                  <option value="solid">Solid</option>
                  <option value="dashed">Dashed</option>
                  <option value="dotted">Dotted</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium">Line Width</label>
                <input
                  type="number"
                  name="styles.basis.lineWidth"
                  value={basisLineWidth}
                  onChange={(e) => {
                    const newWidth = +e.target.value;
                    setSettings({
                      ...settings,
                      styles: {
                        ...settings.styles,
                        basis: { ...settings.styles.basis, lineWidth: newWidth },
                        upper: { ...settings.styles.upper, lineWidth: newWidth },
                        lower: { ...settings.styles.lower, lineWidth: newWidth },
                      }
                    })
                  }}
                  className="w-full bg-gray-700 border border-gray-600 rounded-md p-2 mt-1"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Background Opacity</label>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={areaColor}
                  onChange={(e) => {
                    const newColor = `rgba(33, 150, 243, ${e.target.value})`;
                    setSettings({
                      ...settings,
                      styles: {
                        ...settings.styles,
                        area: { ...settings.styles.area, color: newColor },
                      }
                    })
                  }}
                  className="w-full"
                />
              </div>
            </div>
          );
        })()}
      </div>
    </div>
  );
}