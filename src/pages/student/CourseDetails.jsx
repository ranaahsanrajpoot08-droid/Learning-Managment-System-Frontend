import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { FiArrowLeft, FiPlay, FiClock, FiUsers, FiStar, FiCheckCircle, FiHelpCircle } from "react-icons/fi";
import { useCourses } from "../../context/CourseContext";
import { useQuizzes } from "../../context/QuizContext";
import { courseService } from "../../services/courseService";
import Spinner from "../../components/Spinner";
import toast from "react-hot-toast";

export default function CourseDetails() {
  const { id } = useParams();
  const courseId = +id;
  const navigate = useNavigate();
  const { enroll, isEnrolled } = useCourses();
  const { quizzes } = useQuizzes();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    courseService.getOne(courseId).then(setCourse).finally(() => setLoading(false));
  }, [courseId]);

  if (loading) return <Spinner label="Loading course..." />;
  if (!course) return <p>Course not found.</p>;

  const lessons = course.lessons || [];
  const courseQuizzes = quizzes.filter((q) => q.course_id === courseId);
  const enrolled = isEnrolled(courseId);

  const handleEnroll = async () => {
    try {
      await enroll(courseId);
      toast.success("Successfully enrolled!");
    } catch { toast.error("Enrollment failed"); }
  };

  return (
    <div className="space-y-6">
      <Link to="/student/courses" className="text-sm text-slate-500 hover:text-primary-600 flex items-center gap-1">
        <FiArrowLeft /> Back to courses
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          <div className="card overflow-hidden">
            <img src={course.thumbnail} className="w-full aspect-video object-cover" alt={course.title} />
          </div>
          <div>
            <span className="badge bg-primary-50 text-primary-700">{course.category}</span>
            <h1 className="text-3xl font-bold mt-2">{course.title}</h1>
            <p className="text-slate-600 mt-3">{course.description}</p>
            <div className="flex items-center gap-4 mt-4 text-sm text-slate-500">
              <span className="flex items-center gap-1"><FiClock /> {course.duration}</span>
              <span className="flex items-center gap-1"><FiUsers /> {course.students} students</span>
              <span className="flex items-center gap-1 text-amber-500"><FiStar /> {course.rating}</span>
            </div>
            <p className="text-sm text-slate-500 mt-2">
              Instructor: <span className="font-medium text-slate-700">{course.instructor_name}</span>
            </p>
          </div>

          <div className="card p-5">
            <h3 className="font-semibold text-lg mb-3">Course Content</h3>
            <p className="text-sm text-slate-500 mb-4">{lessons.length} lessons • {course.duration}</p>
            <div className="space-y-2">
              {lessons.map((l, i) => (
                <div key={l.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50">
                  <div className="w-8 h-8 rounded-lg bg-primary-50 text-primary-700 flex items-center justify-center text-sm font-semibold">
                    {i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{l.title}</p>
                    <p className="text-xs text-slate-500">{l.duration}</p>
                  </div>
                  {enrolled ? (
                    <Link to={`/student/courses/${courseId}/lesson/${l.id}`} className="text-primary-600 hover:bg-primary-50 p-2 rounded-lg">
                      <FiPlay />
                    </Link>
                  ) : <span className="text-slate-300"><FiPlay /></span>}
                </div>
              ))}
            </div>

            {courseQuizzes.length > 0 && (
              <div className="mt-5">
                <h4 className="font-semibold mb-2">Quizzes</h4>
                {courseQuizzes.map((q) => (
                  <div key={q.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50">
                    <FiHelpCircle className="text-amber-500" size={20} />
                    <div className="flex-1">
                      <p className="font-medium">{q.title}</p>
                      <p className="text-xs text-slate-500">{q.questions.length} questions</p>
                    </div>
                    <button disabled={!enrolled}
                      onClick={() => navigate(`/student/quiz/${q.id}`)}
                      className="btn-primary text-sm disabled:opacity-50">
                      Start Quiz
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <aside className="space-y-4">
          <div className="card p-5 sticky top-20">
            <p className="text-3xl font-bold">${course.price}</p>
            <p className="text-sm text-slate-500 mb-4">Lifetime access</p>
            {enrolled ? (
              <>
                <button className="btn-primary w-full mb-2" disabled>
                  <FiCheckCircle /> Enrolled
                </button>
                {lessons[0] && (
                  <Link to={`/student/courses/${courseId}/lesson/${lessons[0].id}`} className="btn-outline w-full">
                    <FiPlay /> Start Learning
                  </Link>
                )}
              </>
            ) : (
              <button onClick={handleEnroll} className="btn-primary w-full">Enroll Now</button>
            )}
            <ul className="mt-5 space-y-2 text-sm text-slate-600">
              <li className="flex items-center gap-2"><FiCheckCircle className="text-emerald-500" /> {lessons.length} lessons</li>
              <li className="flex items-center gap-2"><FiCheckCircle className="text-emerald-500" /> Certificate of completion</li>
              <li className="flex items-center gap-2"><FiCheckCircle className="text-emerald-500" /> Full lifetime access</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}