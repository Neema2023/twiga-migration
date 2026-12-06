import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Check, Circle, Trash2 } from "lucide-react";
import { taskDeleted, taskToggled } from "../features/tasks/tasksSlice";
import useDebounce from "../hooks/useDebounce";

export default function TaskList({ search }) {
  const dispatch = useDispatch();
  const tasks = useSelector((state) => state.tasks);
  const subjects = useSelector((state) => state.subjects);
  const [filter, setFilter] = useState("all");
  const debouncedSearch = useDebounce(search, 250);

  const visibleTasks = useMemo(() => tasks.filter((task) => {
    const matchesSearch = task.title.toLowerCase().includes(debouncedSearch.toLowerCase());
    const matchesFilter = filter === "all" || (filter === "done" && task.done) || (filter === "pending" && !task.done);
    return matchesSearch && matchesFilter;
  }), [tasks, debouncedSearch, filter]);

  return (
    <section className="rounded-2xl border border-[#e9e4d9] bg-white p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><div><h2 className="font-bold text-[#263f35]">Study tasks</h2><p className="text-xs text-[#879187]">{visibleTasks.length} tasks in your list</p></div>
        <div className="flex rounded-xl bg-[#f3f3ec] p-1">{["all","pending","done"].map((item) => <button key={item} onClick={() => setFilter(item)} className={`rounded-lg px-3 py-2 text-xs font-semibold capitalize ${filter === item ? "bg-white text-[#263f35] shadow-sm" : "text-[#879187]"}`}>{item}</button>)}</div>
      </div>
      <div className="divide-y divide-[#efede6]">
        {visibleTasks.map((task) => {
          const subject = subjects.find((s) => s.id === task.subjectId);
          return <article key={task.id} className="flex items-center gap-3 py-4">
            <button onClick={() => dispatch(taskToggled(task.id))} className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border ${task.done ? "border-[#78917a] bg-[#78917a] text-white" : "border-[#c9d1c8] text-transparent"}`} aria-label="Toggle task">{task.done && <Check size={14}/>}</button>
            <div className="min-w-0 flex-1"><p className={`truncate text-sm font-semibold ${task.done ? "text-[#a1aaa0] line-through" : "text-[#39463d]"}`}>{task.title}</p><p className="mt-1 text-xs text-[#909a90]">{subject?.name || "No subject"} · {task.dueDate || "No due date"}</p></div>
            <span className={`hidden rounded-full px-2.5 py-1 text-[10px] font-bold sm:inline ${task.priority === "High" ? "bg-[#f8e9e2] text-[#b66d4e]" : task.priority === "Medium" ? "bg-[#f5f0df] text-[#9b8248]" : "bg-[#edf2eb] text-[#6d876e]"}`}>{task.priority}</span>
            <button onClick={() => dispatch(taskDeleted(task.id))} className="rounded-lg p-2 text-[#a2aaa1] hover:bg-[#fbefeb] hover:text-[#b66d4e]" aria-label="Delete task"><Trash2 size={16}/></button>
          </article>;
        })}
        {visibleTasks.length === 0 && <p className="py-8 text-center text-sm text-[#879187]">No tasks match your search.</p>}
      </div>
    </section>
  );
}
