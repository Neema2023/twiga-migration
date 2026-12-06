
import { useOutletContext } from "react-router-dom";
import {
  BookOpenCheck,
  Sparkles,
  ArrowRight,
} from "lucide-react";

import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import SubjectList from "../components/SubjectList";
import TimerDisplay from "../components/TimerDisplay";
import WeeklyStats from "../components/WeeklyStats";
import SessionHistory from "../components/SessionHistory";

export default function DashboardPage() {
  const { search } = useOutletContext();

  return (
    <div className="mx-auto max-w-[1500px] space-y-7">

      <section className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-[#8a968a] dark:text-slate-400">
            <Sparkles size={15} />
            Your learning overview
          </div>

          <h2 className="text-3xl font-extrabold text-[#263f35] dark:text-white">
            Make today count.
          </h2>

          <p className="mt-2 text-sm text-[#7d887e] dark:text-slate-400">
            A calm space to plan, focus and make progress.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-[#e5dfd3] bg-white px-4 py-3 text-sm text-[#526457] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
          <BookOpenCheck size={18} />
          Study planner
        </div>
      </section>

      <WeeklyStats />

      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">

        <section className="space-y-5">
          <div>
            <h3 className="text-lg font-bold text-[#263f35] dark:text-white">
              Plan your study
            </h3>

            <p className="mt-1 text-sm text-[#879187] dark:text-slate-400">
              Add a task and keep track of what needs your attention.
            </p>
          </div>

          <TaskForm />

          <div className="rounded-2xl border border-[#e8e3d8] bg-white p-5 transition-colors dark:border-slate-800 dark:bg-slate-900">

            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-[#263f35] dark:text-white">
                  Recent tasks
                </h3>

                <p className="mt-1 text-xs text-[#879187] dark:text-slate-400">
                  Your study to-do list
                </p>
              </div>

              <ArrowRight size={18} className="text-[#879187] dark:text-slate-400" />
            </div>

            <TaskList search={search} />
          </div>
        </section>

        <section className="space-y-5">
          <TimerDisplay />
          <SubjectList />
          <SessionHistory />
        </section>

      </div>

      <footer className="py-5 text-center text-xs text-[#9aa197] dark:text-slate-500">
        TWIGA STUDY PLANNER · Learn with intention.
      </footer>

    </div>
  );
}
