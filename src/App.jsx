import FeedbackForm from "./components/FeedbackForm";
import ImageSlideshow from "./components/ImageSlideshow";
import TodoList from "./components/TodoList";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6 space-y-10">
      <h1 className="text-3xl font-bold text-center">
        React Mini Apps (Evaluation)
      </h1>

      <FeedbackForm />
      <ImageSlideshow />
      <TodoList />
    </div>
  );
}