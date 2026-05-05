import { FiAward, FiCalendar } from "react-icons/fi";
import { useQuizzes } from "../../context/QuizContext";

export default function Results() {
  const { myResults } = useQuizzes();
  const results = myResults();

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">My Quiz Results</h1>
        <p className="text-slate-500">Track your performance across all quizzes.</p>
      </div>

      {results.length === 0 ? (
        <div className="card p-12 text-center text-slate-400">
          You haven't taken any quizzes yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {results.map((r) => {
            const pct = Math.round((r.score / r.total) * 100);
            const passed = pct >= 60;
            return (
              <div key={r.id} className="card p-5 flex items-center gap-4">
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-xl ${
                  passed ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
                }`}>
                  <FiAward />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold">{r.quizTitle || r.quiz?.title}</h4>
                  <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                    <FiCalendar /> {new Date(r.date || r.created_at).toLocaleDateString()}
                  </p>
                  <div className="mt-2 h-2 bg-slate-100 rounded-full">
                    <div className={`h-full rounded-full ${passed ? "bg-emerald-500" : "bg-amber-500"}`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold">{pct}%</p>
                  <p className="text-xs text-slate-500">{r.score}/{r.total}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}