import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Play, Square } from "lucide-react";
import { timerStarted, timerStopped } from "../features/timer/timerSlice";

export default function TimerDisplay() {
  const dispatch = useDispatch();
  const timer = useSelector((state) => state.timer);
  const subjects = useSelector((state) => state.subjects);
  const [subjectId, setSubjectId] = useState(subjects[0]?.id || "");
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!timer.running || !timer.startedAt) { setElapsed(0); return; }
    const update = () => setElapsed(Math.floor((Date.now() - timer.startedAt) / 1000));
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [timer.running, timer.startedAt]);

  const minutes = String(Math.floor(elapsed / 60)).padStart(2, "0");
  const seconds = String(elapsed % 60).padStart(2, "0");

  function stopTimer() {
    dispatch(timerStopped({ startedAt: timer.startedAt, subjectId: timer.subjectId }));
  }

  return (
    <section className="rounded-2xl bg-[#263f35] p-5 text-[#f4f0e6]">
      <div className="flex items-center justify-between"><div><p className="text-xs font-semibold uppercase tracking-[.16em] text-[#bdcbbd]">Focus session</p><h2 className="mt-1 text-lg font-bold">Pomodoro timer</h2></div><span className="rounded-full bg-[#405b4c] px-3 py-1 text-[10px] font-bold text-[#dbe4d9]">{timer.running ? "IN SESSION" : "READY"}</span></div>
      <div className="my-7 text-center"><p className="font-mono text-5xl font-bold tracking-wider">{minutes}:{seconds}</p><p className="mt-2 text-xs text-[#bdcbbd]">Focus on one thing at a time</p></div>
      {!timer.running && <select value={subjectId} onChange={(e) => setSubjectId(e.target.value)} className="mb-3 w-full rounded-xl border border-[#526b5b] bg-[#344d40] px-3 py-3 text-sm text-white">{subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select>}
      <button onClick={() => timer.running ? stopTimer() : dispatch(timerStarted(subjectId))} className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#d28b69] px-4 py-3 text-sm font-bold text-white hover:bg-[#c47d5b]">{timer.running ? <><Square size={16}/> Finish session</> : <><Play size={16}/> Start studying</>}</button>
      <p className="mt-3 text-center text-[11px] text-[#bdcbbd]">Your timer keeps its start time in Redux; only this display ticks.</p>
    </section>
  );
}
