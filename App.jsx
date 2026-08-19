import React, { useState, useMemo, useEffect } from "react";
import { Search, Plus, X, ThumbsUp, BookOpen, Sparkles, ChevronRight } from "lucide-react";

const SUBJECTS = [
  { id: "math", label: "Matematika", color: "#F4D03F", ink: "#5C4A00" },
  { id: "science", label: "Agham", color: "#7FD8BE", ink: "#0B4A3A" },
  { id: "filipino", label: "Filipino", color: "#FF9E7D", ink: "#5C2200" },
  { id: "english", label: "English", color: "#9DB4FF", ink: "#1B2A6B" },
  { id: "aralpan", label: "Araling Panlipunan", color: "#FF8FC1", ink: "#5C0F35" },
  { id: "cs", label: "Computer Science", color: "#B9A8FF", ink: "#2E1D6B" },
];

const SEED_NOTES = [
  {
    id: "n1",
    title: "Quadratic Formula, step by step",
    subject: "math",
    author: "Mika R.",
    grade: "Grade 10",
    body: "Kapag ang equation ay ax² + bx + c = 0, gamitin ang x = (-b ± √(b²-4ac)) / 2a. Tandaan: kunin muna ang discriminant (b²-4ac) para malaman kung ilan ang solusyon — positive = 2 solutions, zero = 1, negative = walang real solution.",
    votes: 214,
  },
  {
    id: "n2",
    title: "Buod: Noli Me Tangere Kabanata 1-5",
    subject: "filipino",
    author: "Jaymar C.",
    grade: "Grade 9",
    body: "Nagsisimula ang nobela sa handaan ni Kapitan Tiago. Dito unang lumitaw si Ibarra, bagong-uwi mula Europa. Ipinapakita sa unang mga kabanata ang lipunan ng Maynila noong panahon ng Kastila.",
    votes: 189,
  },
  {
    id: "n3",
    title: "Photosynthesis, in plain terms",
    subject: "science",
    author: "Angela T.",
    grade: "Grade 8",
    body: "Ang halaman ay gumagawa ng sariling pagkain gamit ang sunlight, water, at carbon dioxide. Nangyayari ito sa chloroplast. Output: glucose (pagkain) at oxygen (na atin namang nahihinga).",
    votes: 302,
  },
  {
    id: "n4",
    title: "Parts of Speech, quick review",
    subject: "english",
    author: "Kevin D.",
    grade: "Grade 7",
    body: "Noun = pangalan ng tao, bagay, lugar. Verb = kilos. Adjective = naglalarawan ng noun. Adverb = naglalarawan ng verb/adjective. Preposition = nagpapakita ng relasyon (sa, para sa, mula sa).",
    votes: 97,
  },
  {
    id: "n5",
    title: "Sanhi ng Rebolusyong Pilipino",
    subject: "aralpan",
    author: "Liezel M.",
    grade: "Grade 9",
    body: "Tatlong pangunahing sanhi: (1) pang-aabuso ng mga Kastila, (2) pagkakabilanggo at pagkamatay ng mga GomBurZa, (3) paglaganap ng ideya ng reporma at kalayaan sa pamamagitan ng La Liga Filipina at Kilusang Propaganda.",
    votes: 156,
  },
  {
    id: "n6",
    title: "Loops sa Python: for vs while",
    subject: "cs",
    author: "Ronan P.",
    grade: "Grade 11",
    body: "Gamitin ang 'for' kapag alam mo na kung ilang beses uulitin (hal. for i in range(10)). Gamitin ang 'while' kapag depende sa condition kung hanggang kailan tatakbo (hal. while balance > 0).",
    votes: 128,
  },
];

const ROTATIONS = [-2.2, 1.6, -1.1, 2.4, -1.8, 0.9, -2.6, 1.3];

function subjectMeta(id) {
  return SUBJECTS.find((s) => s.id === id) || SUBJECTS[0];
}

export default function App() {
  const [notes, setNotes] = useState(SEED_NOTES);
  const [activeSubject, setActiveSubject] = useState("all");
  const [query, setQuery] = useState("");
  const [openNote, setOpenNote] = useState(null);
  const [showUpload, setShowUpload] = useState(false);
  const [voted, setVoted] = useState({});
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const filtered = useMemo(() => {
    return notes.filter((n) => {
      const matchesSubject = activeSubject === "all" || n.subject === activeSubject;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q || n.title.toLowerCase().includes(q) || n.body.toLowerCase().includes(q);
      return matchesSubject && matchesQuery;
    });
  }, [notes, activeSubject, query]);

  function handleUpvote(id) {
    if (voted[id]) return;
    setVoted((v) => ({ ...v, [id]: true }));
    setNotes((ns) => ns.map((n) => (n.id === id ? { ...n, votes: n.votes + 1 } : n)));
  }

  function handleUpload(newNote) {
    setNotes((ns) => [{ ...newNote, id: "n" + Date.now(), votes: 0 }, ...ns]);
    setShowUpload(false);
    setToast("Na-post ang iyong notes!");
  }

  return (
    <div style={{ fontFamily: "'Inter', sans-serif" }} className="min-h-screen bg-[#FAF9F5] text-[#1B2A4A]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=Caveat:wght@600;700&display=swap');
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-marker { font-family: 'Caveat', cursive; }
        ::selection { background: #F4D03F; }
        .tab-btn { transition: transform 0.15s ease, box-shadow 0.15s ease; }
        .tab-btn:hover { transform: translateY(-2px); }
        .card { transition: transform 0.18s ease, box-shadow 0.18s ease; }
        .card:hover { transform: translateY(-4px) rotate(0deg) !important; box-shadow: 0 14px 28px rgba(27,42,74,0.14); }
        @media (prefers-reduced-motion: reduce) {
          .tab-btn, .card { transition: none !important; }
          .card:hover { transform: none !important; }
        }
      `}</style>

      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-[#E7E2D6] bg-[#FAF9F5]/95 backdrop-blur">
        <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-[#1B2A4A] flex items-center justify-center rotate-[-4deg]">
              <BookOpen size={18} color="#F4D03F" />
            </div>
            <span className="font-display font-700 text-xl tracking-tight">Turo</span>
          </div>
          <div className="flex-1 max-w-md hidden sm:flex items-center gap-2 bg-white border border-[#E7E2D6] rounded-full px-4 py-2 focus-within:ring-2 focus-within:ring-[#F4D03F]">
            <Search size={16} className="text-[#8A8471] shrink-0" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Maghanap ng notes, topic, o subject..."
              className="bg-transparent outline-none text-sm w-full"
            />
          </div>
          <button
            onClick={() => setShowUpload(true)}
            className="tab-btn flex items-center gap-1.5 bg-[#1B2A4A] text-white text-sm font-medium px-4 py-2.5 rounded-full shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1B2A4A]"
          >
            <Plus size={16} /> Mag-post
          </button>
        </div>
        <div className="sm:hidden px-5 pb-3 flex items-center gap-2 bg-white border border-[#E7E2D6] rounded-full mx-5 px-4 py-2">
          <Search size={16} className="text-[#8A8471] shrink-0" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Maghanap ng notes..."
            className="bg-transparent outline-none text-sm w-full"
          />
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-5 pt-10 pb-4">
        <p className="font-marker text-2xl text-[#B7860B] -mb-1">para sa mga estudyanteng Pilipino</p>
        <h1 className="font-display font-700 text-3xl sm:text-4xl leading-tight max-w-xl">
          Ang notes ng iyong mga kaklase, nasa isang lugar na lang.
        </h1>
        <p className="text-[#5B5748] mt-2 max-w-md text-sm sm:text-base">
          Mag-browse, mag-download, o mag-share ng sariling reviewer. Bawat highlighter stroke, may pinaghirapan.
        </p>
      </section>

      {/* Subject tabs */}
      <nav className="max-w-6xl mx-auto px-5 pb-2 flex gap-2 overflow-x-auto">
        <button
          onClick={() => setActiveSubject("all")}
          className="tab-btn shrink-0 text-sm font-medium px-4 py-2 rounded-full border focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
          style={{
            background: activeSubject === "all" ? "#1B2A4A" : "white",
            color: activeSubject === "all" ? "white" : "#1B2A4A",
            borderColor: "#1B2A4A",
          }}
        >
          Lahat
        </button>
        {SUBJECTS.map((s) => (
          <button
            key={s.id}
            onClick={() => setActiveSubject(s.id)}
            className="tab-btn shrink-0 text-sm font-medium px-4 py-2 rounded-full border focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
            style={{
              background: activeSubject === s.id ? s.color : "white",
              color: activeSubject === s.id ? s.ink : "#1B2A4A",
              borderColor: s.color,
            }}
          >
            {s.label}
          </button>
        ))}
      </nav>

      {/* Notes grid */}
      <main className="max-w-6xl mx-auto px-5 pt-6 pb-24">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <Sparkles size={28} className="mx-auto text-[#B7860B] mb-3" />
            <p className="font-display text-lg">Walang nahanap na notes.</p>
            <p className="text-sm text-[#5B5748] mt-1">Subukan ang ibang subject, o ikaw na ang mag-post!</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((n, i) => {
              const meta = subjectMeta(n.subject);
              const rot = ROTATIONS[i % ROTATIONS.length];
              return (
                <button
                  key={n.id}
                  onClick={() => setOpenNote(n)}
                  style={{ transform: `rotate(${rot}deg)`, borderTop: `6px solid ${meta.color}` }}
                  className="card text-left bg-white rounded-xl shadow-[0_6px_16px_rgba(27,42,74,0.08)] p-5 flex flex-col gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2A4A]"
                >
                  <div className="flex items-center justify-between">
                    <span
                      style={{ background: meta.color, color: meta.ink }}
                      className="text-xs font-semibold px-2.5 py-1 rounded-full"
                    >
                      {meta.label}
                    </span>
                    <span className="text-xs text-[#8A8471]">{n.grade}</span>
                  </div>
                  <h3 className="font-display font-600 text-lg leading-snug">{n.title}</h3>
                  <p className="text-sm text-[#5B5748] line-clamp-3">{n.body}</p>
                  <div className="flex items-center justify-between pt-2 mt-auto border-t border-[#F0EDE3]">
                    <span className="text-xs text-[#8A8471]">ni {n.author}</span>
                    <span className="flex items-center gap-1 text-xs font-medium text-[#1B2A4A]">
                      <ThumbsUp size={13} /> {n.votes}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </main>

      {/* Note detail modal */}
      {openNote && (
        <div
          className="fixed inset-0 bg-[#1B2A4A]/40 backdrop-blur-sm flex items-end sm:items-center justify-center z-30 p-0 sm:p-5"
          onClick={() => setOpenNote(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF9F5] rounded-t-2xl sm:rounded-2xl w-full sm:max-w-lg max-h-[85vh] overflow-y-auto p-6 relative"
            style={{ borderTop: `8px solid ${subjectMeta(openNote.subject).color}` }}
          >
            <button
              onClick={() => setOpenNote(null)}
              aria-label="Isara"
              className="absolute top-4 right-4 text-[#8A8471] hover:text-[#1B2A4A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2A4A] rounded-full p-1"
            >
              <X size={20} />
            </button>
            <span
              style={{ background: subjectMeta(openNote.subject).color, color: subjectMeta(openNote.subject).ink }}
              className="text-xs font-semibold px-2.5 py-1 rounded-full"
            >
              {subjectMeta(openNote.subject).label}
            </span>
            <h2 className="font-display font-700 text-2xl mt-3 leading-snug">{openNote.title}</h2>
            <p className="text-xs text-[#8A8471] mt-1">ni {openNote.author} · {openNote.grade}</p>
            <p className="text-[15px] text-[#3A3628] leading-relaxed mt-4 whitespace-pre-wrap">{openNote.body}</p>
            <div className="flex items-center justify-between mt-6 pt-4 border-t border-[#E7E2D6]">
              <button
                onClick={() => handleUpvote(openNote.id)}
                disabled={!!voted[openNote.id]}
                className="flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-full disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2A4A]"
                style={{ background: voted[openNote.id] ? "#EFEAD9" : "#F4D03F", color: "#1B2A4A" }}
              >
                <ThumbsUp size={15} />
                {voted[openNote.id] ? "Nakatulong!" : "Naka-tulong ito"} · {notes.find((n) => n.id === openNote.id)?.votes ?? openNote.votes}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Upload modal */}
      {showUpload && (
        <UploadModal onClose={() => setShowUpload(false)} onSubmit={handleUpload} />
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 bg-[#1B2A4A] text-white text-sm font-medium px-5 py-2.5 rounded-full shadow-lg z-40">
          {toast}
        </div>
      )}
    </div>
  );
}

function UploadModal({ onClose, onSubmit }) {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState(SUBJECTS[0].id);
  const [grade, setGrade] = useState("Grade 10");
  const [author, setAuthor] = useState("");
  const [body, setBody] = useState("");

  const canSubmit = title.trim() && body.trim() && author.trim();

  return (
    <div
      className="fixed inset-0 bg-[#1B2A4A]/40 backdrop-blur-sm flex items-end sm:items-center justify-center z-30 p-0 sm:p-5"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-t-2xl sm:rounded-2xl w-full sm:max-w-lg max-h-[90vh] overflow-y-auto p-6 relative"
      >
        <button
          onClick={onClose}
          aria-label="Isara"
          className="absolute top-4 right-4 text-[#8A8471] hover:text-[#1B2A4A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2A4A] rounded-full p-1"
        >
          <X size={20} />
        </button>
        <h2 className="font-display font-700 text-xl mb-1">Mag-post ng notes</h2>
        <p className="text-sm text-[#5B5748] mb-5">I-share ang iyong reviewer sa ibang estudyante.</p>

        <div className="flex flex-col gap-4">
          <div>
            <label className="text-xs font-semibold text-[#5B5748]">Pamagat</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="hal. Buod ng Photosynthesis"
              className="mt-1 w-full border border-[#E7E2D6] rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#F4D03F]"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-[#5B5748]">Subject</label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="mt-1 w-full border border-[#E7E2D6] rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#F4D03F] bg-white"
              >
                {SUBJECTS.map((s) => (
                  <option key={s.id} value={s.id}>{s.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-[#5B5748]">Grade level</label>
              <input
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                placeholder="Grade 10"
                className="mt-1 w-full border border-[#E7E2D6] rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#F4D03F]"
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-[#5B5748]">Pangalan mo</label>
            <input
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="hal. Mika R."
              className="mt-1 w-full border border-[#E7E2D6] rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#F4D03F]"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#5B5748]">Nilalaman ng notes</label>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Isulat dito ang buod, tips, o reviewer..."
              rows={5}
              className="mt-1 w-full border border-[#E7E2D6] rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#F4D03F] resize-none"
            />
          </div>
          <button
            onClick={() => canSubmit && onSubmit({ title, subject, grade, author, body })}
            disabled={!canSubmit}
            className="flex items-center justify-center gap-1.5 bg-[#1B2A4A] text-white text-sm font-semibold px-4 py-3 rounded-full disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1B2A4A]"
          >
            I-post ang notes <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
