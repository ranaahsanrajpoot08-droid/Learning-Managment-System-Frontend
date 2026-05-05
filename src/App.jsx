import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./context/AuthContext";
import { CourseProvider } from "./context/CourseContext";
import { QuizProvider } from "./context/QuizContext";
import AppRoutes from "./routes/AppRoutes";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CourseProvider>
          <QuizProvider>
            <AppRoutes />
            <Toaster position="top-right" toastOptions={{ duration: 2500 }} />
          </QuizProvider>
        </CourseProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}