interface OHLCV {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

interface BollingerBandPoint {
  basis: number;
  upper: number;
  lower: number;
}

export function computeBollingerBands(
  data: OHLCV[],
  length: number = 20,
  multiplier: number = 2,
  offset: number = 0
): (BollingerBandPoint | null)[] {
  const result: (BollingerBandPoint | null)[] = [];

  for (let i = 0; i < data.length; i++) {
    const dataIndex = i - offset;

    if (dataIndex < length - 1) {
      result.push(null);
      continue;
    }

    const startIndex = dataIndex - (length - 1);
    const endIndex = dataIndex;
    
    if (startIndex < 0) {
        result.push(null);
        continue;
    }

    const slice = data.slice(startIndex, endIndex + 1);
    const closePrices = slice.map(d => d.close);

    const sum = closePrices.reduce((acc, val) => acc + val, 0);
    const basis = sum / length;

    const squaredDiffs = closePrices.map(price => Math.pow(price - basis, 2));
    const variance = squaredDiffs.reduce((acc, val) => acc + val, 0) / length;
    const stdDev = Math.sqrt(variance);

    const upper = basis + multiplier * stdDev;
    const lower = basis - multiplier * stdDev;

    result.push({ basis, upper, lower });
  }

  return result;
}
