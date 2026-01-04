import { useState } from "react";

export default function FeedbackForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState("");
  const [data, setData] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !feedback) {
      alert("All fields are required");
      return;
    }

    setData([...data, { name, email, feedback }]);
    setName("");
    setEmail("");
    setFeedback("");
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-xl font-bold mb-3">Feedback Form</h2>

      <form onSubmit={handleSubmit} className="space-y-2">
        <input
          className="w-full border p-2 rounded"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="w-full border p-2 rounded"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <textarea
          className="w-full border p-2 rounded"
          placeholder="Feedback"
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
        />

        <button className="bg-blue-500 text-white px-4 py-2 rounded">
          Submit
        </button>
      </form>

      <div className="mt-4">
        {data.map((item, i) => (
          <p key={i} className="text-sm">
            <b>{item.name}</b> ({item.email}) : {item.feedback}
          </p>
        ))}
      </div>
    </div>
  );
}