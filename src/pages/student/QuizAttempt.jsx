import { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import QuizEngine from "../../components/QuizEngine";
import { useQuizzes } from "../../context/QuizContext";
import { FiArrowLeft, FiAward } from "react-icons/fi";
import Spinner from "../../components/Spinner";
import toast from "react-hot-toast";

export default function QuizAttempt() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { quizzes, submitQuiz } = useQuizzes();
  const quiz = quizzes.find((q) => q.id === +id);
  const [result, setResult] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  if (!quiz) return <Spinner label="Loading quiz..." />;

  const handleSubmit = async (answers) => {
    setSubmitting(true);
    try {
      const r = await submitQuiz(quiz.id, answers);
      setResult(r);
      toast.success("Quiz submitted!");
    } catch { toast.error("Submission failed"); }
    finally { setSubmitting(false); }
  };

  if (submitting) return <Spinner label="Submitting..." />;

  if (result) {
    const pct = Math.round((result.score / result.total) * 100);
    const passed = pct >= 60;
    return (
      <div className="max-w-xl mx-auto card p-8 text-center">
        <div className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center text-3xl ${
          passed ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
        }`}>
          <FiAward />
        </div>
        <h2 className="text-2xl font-bold mt-4">{passed ? "Congratulations! 🎉" : "Keep practicing! 💪"}</h2>
        <p className="text-slate-500 mt-1">You completed: <strong>{quiz.title}</strong></p>
        <div className="my-6">
          <p className="text-5xl font-bold text-primary-600">{pct}%</p>
          <p className="text-slate-500 mt-1">{result.score} of {result.total} correct</p>
        </div>
        <div className="flex justify-center gap-2">
          <Link to="/student/results" className="btn-outline">View All Results</Link>
          <button onClick={() => navigate(-1)} className="btn-primary">Continue Learning</button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <button onClick={() => navigate(-1)} className="text-sm text-slate-500 hover:text-primary-600 flex items-center gap-1">
        <FiArrowLeft /> Back
      </button>
      <div className="text-center">
        <h1 className="text-2xl font-bold">{quiz.title}</h1>
        <p className="text-slate-500">Answer all questions to see your score</p>
      </div>
      <QuizEngine quiz={quiz} onSubmit={handleSubmit} />
    </div>
  );
}