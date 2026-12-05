export default function SectionTitle({ children, right }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <h2 className="border-l-4 border-primary pl-3 text-lg font-bold text-gray-900">
        {children}
      </h2>
      {right}
    </div>
  );
}
