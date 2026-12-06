import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { taskAdded } from "../features/tasks/tasksSlice";
import { Plus } from "lucide-react";

export default function TaskForm() {
  const dispatch = useDispatch();
  const subjects = useSelector((state) => state.subjects);
  const [title, setTitle] = useState("");
  const [subjectId, setSubjectId] = useState(subjects[0]?.id || "");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("Medium");

  function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim() || !subjectId) return;
    dispatch(taskAdded({ title: title.trim(), subjectId, dueDate, priority }));
    setTitle("");
    setDueDate("");
    setPriority("Medium");
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-[#e9e4d9] bg-white p-5">
      <h2 className="mb-4 font-bold text-[#263f35]">Add a study task</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="What do you need to study?" className="rounded-xl border border-[#e7e4db] px-3 py-3 text-sm outline-none focus:border-[#78917a] sm:col-span-2" required/>
        <select value={subjectId} onChange={(e) => setSubjectId(e.target.value)} className="rounded-xl border border-[#e7e4db] bg-white px-3 py-3 text-sm">{subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select>
        <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="rounded-xl border border-[#e7e4db] px-3 py-3 text-sm"/>
        <select value={priority} onChange={(e) => setPriority(e.target.value)} className="rounded-xl border border-[#e7e4db] bg-white px-3 py-3 text-sm"><option>Low</option><option>Medium</option><option>High</option></select>
        <button className="flex items-center justify-center gap-2 rounded-xl bg-[#263f35] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#385846]"><Plus size={16}/> Add task</button>
      </div>
    </form>
  );
}
