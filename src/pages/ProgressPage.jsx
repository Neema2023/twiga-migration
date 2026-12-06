
import { BarChart3, Sparkles, TrendingUp } from "lucide-react";
import WeeklyStats from "../components/WeeklyStats";
import SessionHistory from "../components/SessionHistory";

export default function ProgressPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-7">
      <section>
        <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-[#8a968a]">
          <Sparkles size={15} />
          Your achievements
        </div>

        <h2 className="text-3xl font-extrabold text-[#263f35]">
          My progress
        </h2>

        <p className="mt-2 text-sm text-[#7d887e]">
          See how your study habits are growing over time.
        </p>
      </section>

      <div className="rounded-2xl border border-[#e8e3d8] bg-white p-5 md:p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#edf1e9] text-[#526d56]">
            <TrendingUp size={21} />
          </div>
          <div>
            <h3 className="font-bold text-[#263f35]">Weekly overview</h3>
            <p className="text-xs text-[#879187]">
              Your study activity and achievements.
            </p>
          </div>
        </div>

        <WeeklyStats />
      </div>

      <div className="rounded-2xl border border-[#e8e3d8] bg-white p-5 md:p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#f5eee4] text-[#b17b4d]">
            <BarChart3 size={21} />
          </div>
          <div>
            <h3 className="font-bold text-[#263f35]">Study history</h3>
            <p className="text-xs text-[#879187]">
              Review your previous focus sessions.
            </p>
          </div>
        </div>

        <SessionHistory />
      </div>
    </div>
  );
}
