"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSession } from "@/lib/SessionContext";
import TickerTape from "./TickerTape";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: "⌂" },
  { href: "/demo/strategy-builder", label: "Strategy Builder", icon: "⌁", group: "Demo Mode" },
  { href: "/demo/backtest", label: "Backtesting", icon: "▤", group: "Demo Mode" },
  { href: "/demo/forward-test", label: "Forward Testing", icon: "▶", group: "Demo Mode" },
  { href: "/live/trading", label: "Live Trading", icon: "⚡", group: "Live Mode", live: true },
  { href: "/settings/news-filter", label: "News Filter", icon: "⚑", group: "Settings" },
  { href: "/ai-assistant", label: "AI Assistant", icon: "✦", group: "Tools" },
  { href: "/chat", label: "Live Chat", icon: "💬", group: "Tools" },
  { href: "/portfolio", label: "Portfolio", icon: "◎", group: "Account" },
  { href: "/reports", label: "Reports & Analytics", icon: "▦", group: "Account" },
];

export default function AppShell({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { session, logout } = useSession();

  let lastGroup = null;

  return (
    <div className="shell-root">
      <div className="shell-topbar">
        <div className="shell-logo">M</div>
        <span className="shell-brand">MK TRADER PRO</span>
        <div className="shell-spacer" />
        {session?.brokerConnected && <span className="shell-broker-badge">● Delta Exchange connected</span>}
        <span className="shell-user">{session?.email}</span>
        <button
          className="shell-logout"
          onClick={() => {
            logout();
            router.replace("/login");
          }}
        >
          Log out
        </button>
      </div>

      <TickerTape />

      <div className="shell-body">
        <nav className="shell-sidebar">
          {NAV_ITEMS.map((item) => {
            const showGroup = item.group && item.group !== lastGroup;
            lastGroup = item.group || lastGroup;
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <div key={item.href}>
                {showGroup && <div className="shell-nav-group">{item.group}</div>}
                <Link href={item.href} className={`shell-nav-item ${active ? "active" : ""} ${item.live ? "live" : ""}`}>
                  <span className="shell-nav-icon">{item.icon}</span>
                  {item.label}
                </Link>
              </div>
            );
          })}
        </nav>

        <main className="shell-content">{children}</main>
      </div>
    </div>
  );
}
