import { BookOpen, Plus } from "lucide-react";
import { useSelector } from "react-redux";
import { selectMinutesPerSubjectThisWeek } from "../features/sessions/sessionSelectors";

export default function SubjectList() {
  const subjects = useSelector((state) => state.subjects);
  const minutes = useSelector(selectMinutesPerSubjectThisWeek);
  return (
    <section className="rounded-2xl border border-[#e9e4d9] bg-white p-5">
      <div className="mb-4 flex items-center justify-between"><div><h2 className="font-bold text-[#263f35]">Your subjects</h2><p className="text-xs text-[#879187]">Keep every topic moving</p></div><button className="rounded-lg bg-[#f2f4ed] p-2 text-[#526b57]" title="Subject list"><Plus size={17}/></button></div>
      <div className="grid grid-cols-2 gap-3">
        {subjects.map((subject) => (
          <div key={subject.id} className="rounded-xl bg-[#f8f7f1] p-3">
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg text-sm font-bold text-white" style={{ backgroundColor: subject.color }}>{subject.icon}</div>
            <p className="text-sm font-semibold text-[#39463d]">{subject.name}</p>
            <p className="mt-1 text-xs text-[#8a948a]">{minutes[subject.id] || 0} min this week</p>
          </div>
        ))}
      </div>
    </section>
  );
}
