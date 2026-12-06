
import { BookOpen, Sparkles } from "lucide-react";
import SubjectList from "../components/SubjectList";

export default function SubjectsPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-7">
      <section>
        <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-[#8a968a]">
          <Sparkles size={15} />
          Your learning collection
        </div>

        <h2 className="text-3xl font-extrabold text-[#263f35]">
          My subjects
        </h2>

        <p className="mt-2 text-sm text-[#7d887e]">
          Organise the topics you are learning and keep your studies on track.
        </p>
      </section>

      <div className="rounded-2xl border border-[#e8e3d8] bg-white p-5 md:p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#edf1e9] text-[#526d56]">
            <BookOpen size={21} />
          </div>
          <div>
            <h3 className="font-bold text-[#263f35]">Your subjects</h3>
            <p className="text-xs text-[#879187]">
              View and manage your study subjects.
            </p>
          </div>
        </div>

        <SubjectList />
      </div>
    </div>
  );
}
