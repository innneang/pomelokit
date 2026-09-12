export default function DeviceIcon({ device }: { device: "ios" | "macos" | "watchos" }) {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {device === "ios" && <><rect x="8" y="3" width="16" height="26" rx="4" /><path d="M13 6h6M14 25h4" /></>}
      {device === "macos" && <><rect x="4" y="5" width="24" height="17" rx="2.5" /><path d="M4 18h24M13 22l-1 5h8l-1-5M10 27h12" /></>}
      {device === "watchos" && <><path d="m11 9 1-6h8l1 6M11 23l1 6h8l1-6M26 13v4" /><rect x="7" y="8" width="18" height="16" rx="5" /><path d="M16 12v5l3 2" /></>}
    </svg>
  );
}
