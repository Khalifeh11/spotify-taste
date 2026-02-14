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
          ? "bg-green-500 text-black border border-green-500 shadow-md shadow-green-500/20"
          : "bg-zinc-900 text-zinc-300 border border-zinc-700 hover:bg-zinc-800 hover:text-white"
      } ${className}`}
      {...props}
    />
  );
}
