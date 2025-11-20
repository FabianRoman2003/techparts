export const USD_TO_BS = 9.90;

export function toBS(usd) {
  return (usd * USD_TO_BS).toFixed(2);
}
    