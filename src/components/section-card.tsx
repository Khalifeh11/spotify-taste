export function SectionCard({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl bg-[#181818] p-5">
      {title && (
        <h2 className="mb-4 text-lg font-semibold text-white">{title}</h2>
      )}
      {children}
    </div>
  );
}
