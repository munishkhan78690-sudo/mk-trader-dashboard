"use client";

const TICKER_DATA = [
  ["BTC/USDT", "67,432.50", "+2.34%", true],
  ["ETH/USDT", "3,521.10", "-0.87%", false],
  ["XAU/USD", "2,415.30", "+0.42%", true],
  ["EUR/USD", "1.0842", "-0.12%", false],
  ["NIFTY50", "24,812.75", "+0.65%", true],
  ["SOL/USDT", "178.92", "+4.12%", true],
  ["GBP/USD", "1.2731", "-0.28%", false],
];

export default function TickerTape() {
  const row = [...TICKER_DATA, ...TICKER_DATA];
  return (
    <div className="shell-ticker">
      <div className="shell-ticker-track">
        {row.map(([sym, price, chg, up], i) => (
          <span key={i}>
            {sym} <b>{price}</b>{" "}
            <span style={{ color: up ? "var(--green)" : "var(--red)" }}>{chg}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
