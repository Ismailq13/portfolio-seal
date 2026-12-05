import { formatDate } from "../utils/format.js";

export default function Meta({ label, date }) {
  return (
    <p className="mt-2 flex items-center gap-2 text-xs">
      <span className="font-medium text-primary">{label}</span>
      <span className="text-gray-300">•</span>
      <time dateTime={date ?? undefined} className="text-gray-500">
        {formatDate(date)}
      </time>
    </p>
  );
}
