type StatusPillProps = {
  status: string;
};

export function StatusPill({ status }: StatusPillProps) {
  const positive = ["AVAILABLE", "CONFIRMED", "PAID", "ACTIVE", "LIVE"].includes(status);
  const neutral = ["PENDING", "PAUSED", "DRAFT"].includes(status);
  return (
    <span
      className={[
        "inline-flex rounded-full px-3 py-1 text-xs font-black",
        positive ? "bg-emerald-300/16 text-emerald-100" : neutral ? "bg-amber-300/16 text-amber-100" : "bg-strawberry/16 text-pink-100"
      ].join(" ")}
    >
      {status.replaceAll("_", " ")}
    </span>
  );
}
