'use client';

import { useEffect, useRef } from 'react';
import { init, dispose, type Chart as KLineChart } from 'klinecharts';
import { BollingerSettingsState } from '../../app/page';

interface ChartProps {
  settings: BollingerSettingsState;
  isBollAdded: boolean;
}

interface OHLCV {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export default function Chart({ settings, isBollAdded }: ChartProps) {
  const chartRef = useRef<HTMLDivElement>(null);
  const chart = useRef<KLineChart | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    chart.current = init(chartRef.current);
    if (!chart.current) {
      return;
    }
    chart.current.setStyles('dark');

    fetch('/data/ohlcv.json')
      .then((res) => res.json())
      .then((data: OHLCV[]) => {
        const chartData = data.map(d => ({
          timestamp: d.time * 1000,
          open: d.open,
          high: d.high,
          low: d.low,
          close: d.close,
          volume: d.volume,
        }));
        chart.current?.applyNewData(chartData);
      })
      .catch((err) => console.error('Failed to load chart data:', err));

    const handleResize = () => chart.current?.resize();
    window.addEventListener('resize', handleResize);

    return () => {
      if (chart.current) {
        dispose(chart.current);
        chart.current = null;
      }
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    if (!chart.current) return;

    if (isBollAdded) {
      const indicators = chart.current.getIndicators({ paneId: 'candle_pane' });
      const bollExists = indicators?.some(ind => ind.name === 'BOLL');
      if (!bollExists) {
        chart.current.createIndicator('BOLL', false, { id: 'candle_pane' });
      }
    } else {
      chart.current.removeIndicator({ paneId: 'candle_pane', name: 'BOLL' });
    }
  }, [isBollAdded]);

  useEffect(() => {
    if (chart.current && isBollAdded) {
      chart.current.overrideIndicator({
        name: 'BOLL',
        calcParams: [settings.length, settings.multiplier],
        styles: settings.styles,
        visible: settings.visible,
      });
    }
  }, [settings, isBollAdded]);

  return <div ref={chartRef} className="w-full h-[500px]" />;
}
