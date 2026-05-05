import { createContext, useContext, useEffect, useState } from "react";
import { quizService } from "../services/quizService";
import { useAuth } from "./AuthContext";

const QuizContext = createContext();
export const useQuizzes = () => useContext(QuizContext);

export function QuizProvider({ children }) {
  const { user } = useAuth();
  const [quizzes, setQuizzes] = useState([]);
  const [results, setResults] = useState([]);

  const fetchQuizzes = async () => {
    try { setQuizzes(await quizService.getAll()); }
    catch (e) { console.error(e); }
  };

  const fetchResults = async () => {
    try { setResults(await quizService.myResults()); }
    catch (e) { console.error(e); }
  };

  useEffect(() => {
    if (user) {
      fetchQuizzes();
      if (user.role === "student") fetchResults();
    }
  }, [user?.id]);

  const addQuiz = async (data) => {
    const q = await quizService.create({
      title: data.title,
      course_id: +data.courseId,
      questions: data.questions,
    });
    setQuizzes((p) => [q, ...p]);
  };

  const deleteQuiz = async (id) => {
    await quizService.remove(id);
    setQuizzes((p) => p.filter((q) => q.id !== id));
  };

  const submitQuiz = async (quizId, answersObj) => {
    // Convert {0:1, 1:2} -> [1,2]
    const answers = Object.values(answersObj);
    const result = await quizService.submit(quizId, answers);
    await fetchResults();
    return result;
  };

  const myResults = () => results;

  return (
    <QuizContext.Provider value={{ quizzes, addQuiz, deleteQuiz, submitQuiz, myResults }}>
      {children}
    </QuizContext.Provider>
  );
} 