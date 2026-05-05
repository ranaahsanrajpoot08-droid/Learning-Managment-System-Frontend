import { useState } from "react";
import { FiPlus, FiTrash2, FiSave } from "react-icons/fi";
import { useQuizzes } from "../../context/QuizContext";
import { useCourses } from "../../context/CourseContext";
import toast from "react-hot-toast";

export default function QuizBuilder() {
  const { quizzes, addQuiz, deleteQuiz } = useQuizzes();
  const { courses } = useCourses();
  const [form, setForm] = useState({
    title: "",
    courseId: courses[0]?.id || "",
    questions: [{ id: 1, question: "", options: ["", "", "", ""], correct: 0 }],
  });

  const updateQ = (idx, patch) =>
    setForm((f) => ({ ...f, questions: f.questions.map((q, i) => (i === idx ? { ...q, ...patch } : q)) }));

  const updateOption = (qIdx, oIdx, value) =>
    setForm((f) => ({
      ...f,
      questions: f.questions.map((q, i) =>
        i === qIdx ? { ...q, options: q.options.map((o, j) => (j === oIdx ? value : o)) } : q
      ),
    }));

  const addQ = () => setForm((f) => ({
    ...f,
    questions: [...f.questions, { id: Date.now(), question: "", options: ["", "", "", ""], correct: 0 }],
  }));
  const removeQ = (idx) => setForm((f) => ({ ...f, questions: f.questions.filter((_, i) => i !== idx) }));

  const save = () => {
    if (!form.title || !form.courseId || form.questions.some((q) => !q.question || q.options.some((o) => !o))) {
      return toast.error("Please fill all fields");
    }
    addQuiz({ ...form, courseId: +form.courseId });
    toast.success("Quiz created!");
    setForm({ title: "", courseId: courses[0]?.id || "",
      questions: [{ id: 1, question: "", options: ["", "", "", ""], correct: 0 }] });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Quiz Builder</h1>
        <p className="text-slate-500">Create dynamic quizzes for your courses.</p>
      </div>

      <div className="card p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="text-sm font-medium block mb-1">Quiz Title</label>
            <input className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </div>
          <div>
            <label className="text-sm font-medium block mb-1">Course</label>
            <select className="input" value={form.courseId} onChange={(e) => setForm({ ...form, courseId: e.target.value })}>
              {courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
            </select>
          </div>
        </div>

        {form.questions.map((q, i) => (
          <div key={q.id} className="border border-slate-200 rounded-xl p-4 bg-slate-50">
            <div className="flex justify-between items-start mb-3">
              <h4 className="font-semibold">Question {i + 1}</h4>
              {form.questions.length > 1 && (
                <button onClick={() => removeQ(i)} className="text-rose-600 hover:bg-rose-50 p-1 rounded">
                  <FiTrash2 />
                </button>
              )}
            </div>
            <input className="input mb-3" placeholder="Question text"
              value={q.question} onChange={(e) => updateQ(i, { question: e.target.value })} />
            <div className="space-y-2">
              {q.options.map((opt, j) => (
                <div key={j} className="flex items-center gap-2">
                  <input type="radio" name={`correct-${i}`} checked={q.correct === j}
                    onChange={() => updateQ(i, { correct: j })} className="accent-primary-600" />
                  <input className="input" placeholder={`Option ${String.fromCharCode(65 + j)}`}
                    value={opt} onChange={(e) => updateOption(i, j, e.target.value)} />
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="flex gap-2">
          <button onClick={addQ} className="btn-outline"><FiPlus /> Add Question</button>
          <button onClick={save} className="btn-primary"><FiSave /> Save Quiz</button>
        </div>
      </div>

      <div>
        <h3 className="font-semibold mb-3">Existing Quizzes</h3>
        <div className="space-y-2">
          {quizzes.map((q) => {
            const course = courses.find((c) => c.id === q.courseId);
            return (
              <div key={q.id} className="card p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium">{q.title}</p>
                  <p className="text-xs text-slate-500">
                    {course?.title || "Untitled"} • {q.questions.length} questions
                  </p>
                </div>
                <button onClick={() => { if (confirm("Delete?")) { deleteQuiz(q.id); toast.success("Deleted"); } }}
                  className="text-rose-600 hover:bg-rose-50 p-2 rounded-lg"><FiTrash2 /></button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}