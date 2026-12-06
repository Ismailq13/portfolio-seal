import { useState } from "react";
import Pagination from "./Pagination.jsx";
import SectionTitle from "./SectionTitle.jsx";
import { formatDate } from "../utils/format.js";

const MAX_LENGTH = 50;
const PER_PAGE = 5;

function loadComments(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function Avatar() {
  return (
    <div
      className="grid size-9 shrink-0 place-items-center rounded-full bg-primary/10 text-sm font-bold text-primary"
      aria-hidden="true"
    >
      P
    </div>
  );
}

export default function Comments({ articleId }) {
  const storageKey = `komentar:${articleId}`;
  const [comments, setComments] = useState(() => loadComments(storageKey));
  const [text, setText] = useState("");
  const [page, setPage] = useState(1);

  function handleSubmit(e) {
    e.preventDefault();
    const clean = text.trim().slice(0, MAX_LENGTH);
    if (!clean) return;

    const comment = {
      id: crypto.randomUUID(),
      text: clean,
      date: new Date().toISOString(),
    };
    const next = [comment, ...comments];
    setComments(next);
    setText("");
    setPage(1);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // penyimpanan penuh/diblokir: komentar tetap tampil sampai tab ditutup
    }
  }

  const visible = comments.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <section className="mt-14">
      <SectionTitle>Komentar</SectionTitle>
      <form onSubmit={handleSubmit} className="flex gap-3">
        <Avatar />
        <div className="flex-1">
          <label htmlFor="komentar" className="sr-only">
            Tulis komentar
          </label>
          <textarea
            id="komentar"
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={MAX_LENGTH}
            rows={4}
            placeholder="Apa yang ingin anda tanyakan?"
            className="w-full resize-none rounded-md border border-gray-200 p-3 text-sm outline-none focus:border-primary"
          />
          <p className="text-right text-xs text-gray-400">
            {text.length}/{MAX_LENGTH}
          </p>
          <button
            type="submit"
            disabled={!text.trim()}
            className="mt-2 rounded-md bg-primary px-4 py-2 text-sm text-white disabled:opacity-50"
          >
            Kirim
          </button>
        </div>
      </form>

      <ul className="mt-8 divide-y divide-gray-100">
        {visible.length === 0 && (
          <li className="py-4 text-sm text-gray-500">
            Belum ada komentar. Jadilah yang pertama.
          </li>
        )}
        {visible.map((c) => (
          <li key={c.id} className="flex gap-3 py-4">
            <Avatar />
            <div>
              <p className="text-xs">
                <span className="font-semibold text-gray-900">Pembaca</span>
                <span className="text-gray-400"> • {formatDate(c.date)}</span>
              </p>
              <p className="mt-1 break-words text-sm text-gray-700">{c.text}</p>
            </div>
          </li>
        ))}
      </ul>
      <Pagination
        page={page}
        totalItems={comments.length}
        perPage={PER_PAGE}
        onChange={setPage}
      />
    </section>
  );
}
