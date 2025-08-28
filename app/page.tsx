'use client';

import { useState } from 'react';
import Chart from '@/src/components/Chart';
import BollingerSettings from '@/src/components/BollingerSettings';
import { IndicatorStyle } from 'klinecharts';

export interface BollingerSettingsState {
  length: number;
  multiplier: number;
  offset: number;
  visible: boolean;
  styles: {
    basis: Partial<IndicatorStyle>;
    upper: Partial<IndicatorStyle>;
    lower: Partial<IndicatorStyle>;
    area: Partial<IndicatorStyle>;
  };
}

export default function Home() {
  const [isBollAdded, setIsBollAdded] = useState(false);
  const [settings, setSettings] = useState<BollingerSettingsState>({
    length: 20,
    multiplier: 2,
    offset: 0,
    visible: true,
    styles: {
      basis: {
        style: 'solid',
        lineWidth: 1,
        color: '#FFD700',
      },
      upper: {
        style: 'solid',
        lineWidth: 1,
        color: '#2196F3',
      },
      lower: {
        style: 'solid',
        lineWidth: 1,
        color: '#2196F3',
      },
      area: {
        color: 'rgba(33, 150, 243, 0.2)',
        visible: true,
      },
    },
  });

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="w-full">
        <h1 className="text-4xl font-bold text-center mb-8">Bollinger Bands Chart</h1>
        <div className="text-center mb-4">
          <button
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            onClick={() => setIsBollAdded(!isBollAdded)}
          >
            {isBollAdded ? 'Remove Bollinger Bands' : 'Add Bollinger Bands'}
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-[1fr_300px] gap-8">
          <Chart settings={settings} isBollAdded={isBollAdded} />
          {isBollAdded && (
            <BollingerSettings settings={settings} setSettings={setSettings} />
          )}
        </div>
      </div>
    </main>
  );
}
