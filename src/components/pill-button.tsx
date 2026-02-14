interface PillButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
}

export function PillButton({
  active = false,
  className = "",
  ...props
}: PillButtonProps) {
  return (
    <button
      className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
        active
          ? "bg-green-500 text-black"
          : "bg-zinc-800 text-white hover:bg-zinc-700"
      } ${className}`}
      {...props}
    />
  );
}
