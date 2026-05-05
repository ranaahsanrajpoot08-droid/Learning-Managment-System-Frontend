import { useState } from "react";
import { FiArrowLeft, FiArrowRight, FiCheck } from "react-icons/fi";

export default function QuizEngine({ quiz, onSubmit }) {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});

  const q = quiz.questions[current];
  const select = (i) => setAnswers((p) => ({ ...p, [current]: i }));
  const progress = Math.round(((current + 1) / quiz.questions.length) * 100);

  return (
    <div className="card p-6 max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-3">
        <span className="text-sm text-slate-500">
          Question {current + 1} of {quiz.questions.length}
        </span>
        <span className="text-sm font-medium text-primary-600">{progress}%</span>
      </div>
      <div className="h-2 bg-slate-100 rounded-full mb-6">
        <div className="h-full bg-primary-600 rounded-full transition-all" style={{ width: `${progress}%` }} />
      </div>

      <h3 className="text-lg font-semibold mb-4">{q.question}</h3>
      <div className="space-y-2">
        {q.options.map((opt, i) => (
          <button key={i} onClick={() => select(i)}
            className={`w-full text-left px-4 py-3 rounded-lg border-2 transition ${
              answers[current] === i
                ? "border-primary-600 bg-primary-50"
                : "border-slate-200 hover:border-slate-300"
            }`}>
            <span className="font-medium mr-2">{String.fromCharCode(65 + i)}.</span>{opt}
          </button>
        ))}
      </div>

      <div className="flex justify-between mt-6">
        <button disabled={current === 0} onClick={() => setCurrent((c) => c - 1)}
          className="btn-outline disabled:opacity-50">
          <FiArrowLeft /> Previous
        </button>
        {current < quiz.questions.length - 1 ? (
          <button onClick={() => setCurrent((c) => c + 1)} className="btn-primary">
            Next <FiArrowRight />
          </button>
        ) : (
          <button onClick={() => onSubmit(answers)} className="btn-primary">
            <FiCheck /> Submit Quiz
          </button>
        )}
      </div>
    </div>
  );
}