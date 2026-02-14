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
          ? "bg-[#1DB954] text-black"
          : "bg-[#282828] text-white hover:bg-[#333333]"
      } ${className}`}
      {...props}
    />
  );
}
