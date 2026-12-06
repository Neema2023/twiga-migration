# Twiga Migration Results

Fill in the Before column from the Context baseline and the After column from the Redux implementation using React DevTools Profiler.

| Measurement | Before (Context) | After (RTK) |
|---|---|---|
| Components re-rendering while typing in search | Measure locally | Measure locally |
| Commit time typing 10 characters | Measure locally (ms) | Measure locally (ms) |
| Components re-rendering per timer tick | Measure locally | TimerDisplay only |
| Can you find which action changed state? | No built-in action history | Yes, Redux DevTools |
| Lines of state code | Count baseline | Count final state files |
| Number of files for state | Count baseline | Count final state files |

## Notes

Redux DevTools shows dispatched action names and state changes. Search is local to TaskList and the one-second elapsed timer is local to TimerDisplay, so neither needs to update the global store every keystroke or second.
