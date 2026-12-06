
import { Clock3, Sparkles } from "lucide-react";
import TimerDisplay from "../components/TimerDisplay";
import SessionHistory from "../components/SessionHistory";

export default function TimerPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-7">
      <section>
        <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-[#8a968a]">
          <Sparkles size={15} />
          Focus time
        </div>

        <h2 className="text-3xl font-extrabold text-[#263f35]">
          Study timer
        </h2>

        <p className="mt-2 text-sm text-[#7d887e]">
          Give your attention to one task at a time and build a consistent study habit.
        </p>
      </section>

      <div className="rounded-2xl border border-[#e8e3d8] bg-white p-5 md:p-8">
        <div className="mb-6 flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#f5eee4] text-[#b17b4d]">
            <Clock3 size={21} />
          </div>
          <div>
            <h3 className="font-bold text-[#263f35]">Focus session</h3>
            <p className="text-xs text-[#879187]">
              Start a session and stay focused.
            </p>
          </div>
        </div>

        <TimerDisplay />
      </div>

      <div className="rounded-2xl border border-[#e8e3d8] bg-white p-5 md:p-6">
        <h3 className="mb-4 text-lg font-bold text-[#263f35]">
          Recent study sessions
        </h3>
        <SessionHistory />
      </div>
    </div>
  );
}
