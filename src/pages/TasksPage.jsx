
import { useOutletContext } from "react-router-dom";
import { ClipboardList, Sparkles } from "lucide-react";

import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

export default function TasksPage() {
  const { search } = useOutletContext();

  return (
    <div className="mx-auto max-w-5xl space-y-7">

      <section>
        <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-[#8a968a] dark:text-slate-400">
          <Sparkles size={15} />
          Stay organised
        </div>

        <h2 className="text-3xl font-extrabold text-[#263f35] dark:text-white">
          My tasks
        </h2>

        <p className="mt-2 text-sm text-[#7d887e] dark:text-slate-400">
          Create tasks, follow your priorities and celebrate completed work.
        </p>
      </section>

      <div className="rounded-2xl border border-[#e8e3d8] bg-white p-5 transition-colors dark:border-slate-800 dark:bg-slate-900 md:p-6">

        <div className="mb-5 flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#edf1e9] text-[#526d56] dark:bg-slate-800 dark:text-emerald-400">
            <ClipboardList size={21} />
          </div>

          <div>
            <h3 className="font-bold text-[#263f35] dark:text-white">
              Create a task
            </h3>

            <p className="text-xs text-[#879187] dark:text-slate-400">
              Add something you want to accomplish.
            </p>
          </div>
        </div>

        <TaskForm />
      </div>

      <div className="rounded-2xl border border-[#e8e3d8] bg-white p-5 transition-colors dark:border-slate-800 dark:bg-slate-900 md:p-6">

        <div className="mb-5">
          <h3 className="text-lg font-bold text-[#263f35] dark:text-white">
            All tasks
          </h3>

          <p className="mt-1 text-sm text-[#879187] dark:text-slate-400">
            Search and manage your study tasks.
          </p>
        </div>

        <TaskList search={search} />
      </div>

    </div>
  );
}
