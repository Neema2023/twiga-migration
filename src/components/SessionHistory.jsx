import { useSelector } from "react-redux";
import { Clock3 } from "lucide-react";

export default function SessionHistory() {
  const sessions = useSelector((state) => state.sessions);
  const subjects = useSelector((state) => state.subjects);
  return (
    <section className="rounded-2xl border border-[#e9e4d9] bg-white p-5">
      <div className="mb-4 flex items-center gap-2"><Clock3 size={18} className="text-[#78917a]"/><h2 className="font-bold text-[#263f35]">Recent sessions</h2></div>
      {sessions.length === 0 ? <p className="py-5 text-sm text-[#879187]">Your completed study sessions will appear here.</p> :
        <div className="space-y-3">{sessions.slice(0,5).map((session) => <div key={session.id} className="flex justify-between gap-3 border-b border-[#efede6] pb-3 text-sm"><span className="text-[#536156]">{subjects.find((s) => s.id === session.subjectId)?.name || "Study session"}</span><strong className="text-[#263f35]">{session.durationMinutes} min</strong></div>)}</div>}
    </section>
  );
}
