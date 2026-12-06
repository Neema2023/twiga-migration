import { useSelector } from "react-redux";
import { selectCompletedCount } from "../features/tasks/taskSelectors";
import { selectMinutesPerSubjectThisWeek } from "../features/sessions/sessionSelectors";

export default function WeeklyStats() {
  const completed = useSelector(selectCompletedCount);
  const minutes = useSelector(selectMinutesPerSubjectThisWeek);
  const totalMinutes = Object.values(minutes).reduce((sum, value) => sum + value, 0);
  return (
    <section className="grid grid-cols-2 gap-3">
      <div className="rounded-2xl bg-[#e7ede4] p-4"><p className="text-xs font-semibold text-[#687b69]">Tasks completed</p><p className="mt-2 text-3xl font-extrabold text-[#263f35]">{completed}</p><p className="mt-1 text-[11px] text-[#788879]">Keep the momentum</p></div>
      <div className="rounded-2xl bg-[#f5e9e1] p-4"><p className="text-xs font-semibold text-[#a16e55]">Study minutes</p><p className="mt-2 text-3xl font-extrabold text-[#704b3a]">{totalMinutes}</p><p className="mt-1 text-[11px] text-[#a17e6b]">This week</p></div>
    </section>
  );
}
