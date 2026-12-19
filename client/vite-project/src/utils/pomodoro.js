// Build an exact-length focus session. A break is added only when session time remains.
export function buildPomodoroPlan(totalMinutes, focusMinutes, shortBreakMinutes, longBreakMinutes, longBreakEvery) {
  const values = [totalMinutes, focusMinutes, shortBreakMinutes, longBreakMinutes, longBreakEvery];
  if (values.some(value => !Number.isFinite(value) || value <= 0)) {
    throw new Error("Pomodoro settings must be positive numbers");
  }

  const plan = [];
  let remaining = Math.floor(totalMinutes);
  let focusCount = 0;

  while (remaining > 0) {
    const focusBlock = Math.min(Math.floor(focusMinutes), remaining);
    plan.push({ type: "focus", minutes: focusBlock });
    remaining -= focusBlock;
    focusCount += 1;

    if (remaining <= 0) break;

    const isLongBreak = focusCount % Math.floor(longBreakEvery) === 0;
    const breakLength = isLongBreak ? Math.floor(longBreakMinutes) : Math.floor(shortBreakMinutes);
    const actualBreak = Math.min(breakLength, remaining);
    plan.push({ type: isLongBreak ? "long-break" : "short-break", minutes: actualBreak });
    remaining -= actualBreak;
  }

  return plan;
}
