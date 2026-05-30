import { useState, useEffect } from "react";

const WEEKS = [
  {
    week: 1,
    label: "Week 1 — Build the Base",
    theme: "Getting your body used to moving. Don't overthink it.",
    days: [
      {
        day: 1, label: "Monday", type: "strength",
        exercises: [
          { name: "Knee Push-Ups", sets: 3, reps: 10, rest: "60s", img: "https://images.unsplash.com/photo-1616803689943-5601631c7fec?w=400&q=80", tip: "Keep your back flat, lower chest to floor." },
          { name: "Bodyweight Squats", sets: 3, reps: 15, rest: "60s", img: "https://images.unsplash.com/photo-1574680178050-55c6a6a96e0a?w=400&q=80", tip: "Feet shoulder-width, go until thighs are parallel." },
          { name: "Ab Crunches", sets: 3, reps: 10, rest: "45s", img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=80", tip: "Slow and controlled. Feel the squeeze at the top." },
          { name: "Plank Hold", sets: 3, reps: "15s", rest: "45s", img: "https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=400&q=80", tip: "Squeeze your whole body. Don't let your hips drop." },
        ]
      },
      { day: 2, label: "Tuesday", type: "rest", exercises: [] },
      {
        day: 3, label: "Wednesday", type: "cardio",
        exercises: [
          { name: "Brisk Walk / Jog", sets: 1, reps: "20 min", rest: "—", img: "https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=400&q=80", tip: "Walk fast enough that talking feels hard. Or jog slow — your choice." },
          { name: "High Knees", sets: 3, reps: "20s", rest: "40s", img: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=400&q=80", tip: "Drive knees up to hip height. Pump your arms." },
          { name: "Wall Sit", sets: 3, reps: "20s", rest: "60s", img: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=400&q=80", tip: "Thighs parallel to floor. Keep back flat against wall." },
        ]
      },
      { day: 4, label: "Thursday", type: "rest", exercises: [] },
      {
        day: 5, label: "Friday", type: "strength",
        exercises: [
          { name: "Knee Push-Ups", sets: 3, reps: 12, rest: "60s", img: "https://images.unsplash.com/photo-1616803689943-5601631c7fec?w=400&q=80", tip: "2 more reps than Monday. You got this." },
          { name: "Reverse Lunges", sets: 3, reps: 10, rest: "60s", img: "https://images.unsplash.com/photo-1434682881908-b43d0467b798?w=400&q=80", tip: "Step back, drop your back knee near the floor." },
          { name: "Ab Crunches", sets: 3, reps: 12, rest: "45s", img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=80", tip: "Control the way down — don't just flop." },
          { name: "Plank Hold", sets: 3, reps: "20s", rest: "45s", img: "https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=400&q=80", tip: "5 more seconds than before. Small wins." },
        ]
      },
      {
        day: 6, label: "Saturday", type: "football",
        exercises: [
          { name: "Wall Passing (both feet)", sets: 1, reps: "15 min", rest: "—", img: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=400&q=80", tip: "10 touches with weak foot for every 5 with strong foot." },
          { name: "Sprint 20m × Jog Back", sets: 6, reps: 1, rest: "90s", img: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&q=80", tip: "Sprint HARD. Jog back to recover. Football fitness is bursts." },
        ]
      },
      { day: 7, label: "Sunday", type: "rest", exercises: [] },
    ]
  },
  {
    week: 2,
    label: "Week 2 — Build the Habit",
    theme: "Routine is forming. A little harder this week.",
    days: [
      {
        day: 8, label: "Monday", type: "strength",
        exercises: [
          { name: "Knee Push-Ups", sets: 3, reps: 15, rest: "60s", img: "https://images.unsplash.com/photo-1616803689943-5601631c7fec?w=400&q=80", tip: "If you can do 15 easily, try 5 real push-ups at the end." },
          { name: "Bodyweight Squats", sets: 3, reps: 20, rest: "60s", img: "https://images.unsplash.com/photo-1574680178050-55c6a6a96e0a?w=400&q=80", tip: "Pause 1 second at the bottom." },
          { name: "Leg Raises", sets: 3, reps: 10, rest: "45s", img: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=400&q=80", tip: "Lie flat. Lift both legs to 90°. Lower slowly without touching floor." },
          { name: "Plank Hold", sets: 3, reps: "25s", rest: "45s", img: "https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=400&q=80", tip: "Add 5s every session. Trust the process." },
        ]
      },
      { day: 9, label: "Tuesday", type: "rest", exercises: [] },
      {
        day: 10, label: "Wednesday", type: "cardio",
        exercises: [
          { name: "Jog", sets: 1, reps: "25 min", rest: "—", img: "https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=400&q=80", tip: "Slow is fine. Just keep moving the whole time." },
          { name: "Burpees", sets: 3, reps: 8, rest: "60s", img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80", tip: "Drop down, chest to floor, jump up, clap above head." },
          { name: "High Knees", sets: 3, reps: "30s", rest: "40s", img: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=400&q=80", tip: "Speed matters here. Go as fast as you can." },
        ]
      },
      { day: 11, label: "Thursday", type: "rest", exercises: [] },
      {
        day: 12, label: "Friday", type: "strength",
        exercises: [
          { name: "Real Push-Ups (attempt)", sets: 2, reps: "max", rest: "90s", img: "https://images.unsplash.com/photo-1598971457999-ca4ef48a9a71?w=400&q=80", tip: "Try proper push-ups. Even if you get 1-2, that's huge progress." },
          { name: "Knee Push-Ups (rest)", sets: 2, reps: 15, rest: "60s", img: "https://images.unsplash.com/photo-1616803689943-5601631c7fec?w=400&q=80", tip: "Finish your sets with knee push-ups if arms give out." },
          { name: "Reverse Lunges", sets: 3, reps: 12, rest: "60s", img: "https://images.unsplash.com/photo-1434682881908-b43d0467b798?w=400&q=80", tip: "2 more reps. Feel the burn in your quads." },
          { name: "Leg Raises", sets: 3, reps: 12, rest: "45s", img: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=400&q=80", tip: "Keep the lower back pressed into the floor." },
        ]
      },
      {
        day: 13, label: "Saturday", type: "football",
        exercises: [
          { name: "Wall Passing (both feet)", sets: 1, reps: "20 min", rest: "—", img: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=400&q=80", tip: "Focus on first touch. Receive, control, pass." },
          { name: "Sprint 30m × Jog Back", sets: 8, reps: 1, rest: "90s", img: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&q=80", tip: "More distance. Maximum effort each sprint." },
        ]
      },
      { day: 14, label: "Sunday", type: "rest", exercises: [] },
    ]
  },
  {
    week: 3,
    label: "Week 3 — Push Harder",
    theme: "Two weeks in. Your body is adapting. Time to level up.",
    days: [
      {
        day: 15, label: "Monday", type: "strength",
        exercises: [
          { name: "Real Push-Ups", sets: 3, reps: "max", rest: "90s", img: "https://images.unsplash.com/photo-1598971457999-ca4ef48a9a71?w=400&q=80", tip: "No more knee push-ups. You're ready." },
          { name: "Jump Squats", sets: 3, reps: 12, rest: "60s", img: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=400&q=80", tip: "Squat down, explode up. Land soft. This builds power for sprinting." },
          { name: "Leg Raises", sets: 3, reps: 15, rest: "45s", img: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=400&q=80", tip: "Slower = harder. Try 3 seconds down." },
          { name: "Plank Hold", sets: 3, reps: "35s", rest: "45s", img: "https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=400&q=80", tip: "Contract your abs, glutes, everything." },
        ]
      },
      { day: 16, label: "Tuesday", type: "rest", exercises: [] },
      {
        day: 17, label: "Wednesday", type: "cardio",
        exercises: [
          { name: "Interval Run", sets: 1, reps: "30 min", rest: "—", img: "https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=400&q=80", tip: "2 min jog, 1 min sprint, repeat. This is what builds football stamina." },
          { name: "Burpees", sets: 3, reps: 12, rest: "60s", img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80", tip: "4 more than last week. You're stronger now." },
        ]
      },
      { day: 18, label: "Thursday", type: "rest", exercises: [] },
      {
        day: 19, label: "Friday", type: "strength",
        exercises: [
          { name: "Push-Ups", sets: 4, reps: "max", rest: "90s", img: "https://images.unsplash.com/photo-1598971457999-ca4ef48a9a71?w=400&q=80", tip: "4 sets now. Rest 90s between each." },
          { name: "Jump Squats", sets: 3, reps: 15, rest: "60s", img: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=400&q=80", tip: "Higher jump each rep." },
          { name: "Mountain Climbers", sets: 3, reps: "30s", rest: "45s", img: "https://images.unsplash.com/photo-1434608519344-49d77a124f34?w=400&q=80", tip: "Fast feet. Drive knees to chest alternately." },
          { name: "Plank Hold", sets: 3, reps: "40s", rest: "45s", img: "https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=400&q=80", tip: "Nearly a minute. Almost there." },
        ]
      },
      {
        day: 20, label: "Saturday", type: "football",
        exercises: [
          { name: "Wall Passing (both feet)", sets: 1, reps: "20 min", rest: "—", img: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=400&q=80", tip: "Vary the pace. Hard passes and soft passes." },
          { name: "Sprint 40m × Jog Back", sets: 8, reps: 1, rest: "90s", img: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&q=80", tip: "Longer sprint. Push through the fatigue." },
          { name: "Pick-Up Game", sets: 1, reps: "Full game", rest: "—", img: "https://images.unsplash.com/photo-1508098682722-e99c643e7485?w=400&q=80", tip: "Apply everything in a real game. Use your weak foot." },
        ]
      },
      { day: 21, label: "Sunday", type: "rest", exercises: [] },
    ]
  },
  {
    week: 4,
    label: "Week 4 — Elite Mode",
    theme: "Final week. Show yourself what you're made of.",
    days: [
      {
        day: 22, label: "Monday", type: "strength",
        exercises: [
          { name: "Push-Ups", sets: 4, reps: 15, rest: "75s", img: "https://images.unsplash.com/photo-1598971457999-ca4ef48a9a71?w=400&q=80", tip: "If you can't do 15 yet, do max. You will get there." },
          { name: "Jump Squats", sets: 4, reps: 15, rest: "60s", img: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=400&q=80", tip: "Explosive. Think of it as training for first step pace." },
          { name: "Mountain Climbers", sets: 3, reps: "40s", rest: "45s", img: "https://images.unsplash.com/photo-1434608519344-49d77a124f34?w=400&q=80", tip: "Go hard. This is cardio + core in one." },
          { name: "Plank Hold", sets: 3, reps: "50s", rest: "45s", img: "https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=400&q=80", tip: "50 seconds. That's massive progress from where you started." },
        ]
      },
      { day: 23, label: "Tuesday", type: "rest", exercises: [] },
      {
        day: 24, label: "Wednesday", type: "cardio",
        exercises: [
          { name: "Interval Run", sets: 1, reps: "35 min", rest: "—", img: "https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=400&q=80", tip: "90s jog, 60s sprint, 30s max sprint. Repeat. This is real fitness." },
          { name: "Burpees", sets: 4, reps: 12, rest: "60s", img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80", tip: "4 sets of 12. You would've laughed at this in week 1." },
        ]
      },
      { day: 25, label: "Thursday", type: "rest", exercises: [] },
      {
        day: 26, label: "Friday", type: "strength",
        exercises: [
          { name: "Push-Up Ladder", sets: 1, reps: "1-2-3-4-5-4-3-2-1", rest: "30s between", img: "https://images.unsplash.com/photo-1598971457999-ca4ef48a9a71?w=400&q=80", tip: "1 push-up, rest 30s, 2 push-ups, rest 30s... all the way to 5, then back down." },
          { name: "Jump Squats", sets: 4, reps: 20, rest: "60s", img: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=400&q=80", tip: "Week 4. Go all out." },
          { name: "Mountain Climbers", sets: 4, reps: "45s", rest: "45s", img: "https://images.unsplash.com/photo-1434608519344-49d77a124f34?w=400&q=80", tip: "Fast and hard. Don't slow down." },
          { name: "Plank Hold", sets: 3, reps: "60s", rest: "45s", img: "https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=400&q=80", tip: "1 FULL MINUTE. You started at 15 seconds. Remember that." },
        ]
      },
      {
        day: 27, label: "Saturday", type: "football",
        exercises: [
          { name: "Full Session: Ball Mastery", sets: 1, reps: "30 min", rest: "—", img: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=400&q=80", tip: "Toe taps, inside-outside, sole rolls, wall passes. Non-stop." },
          { name: "Sprint 50m × Jog Back", sets: 10, reps: 1, rest: "75s", img: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&q=80", tip: "10 sprints. You are not the same person from day 1." },
        ]
      },
      { day: 28, label: "Sunday", type: "rest", exercises: [] },
      {
        day: 29, label: "Bonus Day 29", type: "strength",
        exercises: [
          { name: "MAX Push-Up Test", sets: 1, reps: "max ever", rest: "—", img: "https://images.unsplash.com/photo-1598971457999-ca4ef48a9a71?w=400&q=80", tip: "Do as many as possible in one set. This is your benchmark." },
          { name: "MAX Squat Test", sets: 1, reps: "max ever", rest: "—", img: "https://images.unsplash.com/photo-1574680178050-55c6a6a96e0a?w=400&q=80", tip: "How many bodyweight squats can you do?" },
          { name: "Plank MAX Hold", sets: 1, reps: "as long as possible", rest: "—", img: "https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=400&q=80", tip: "Hold until you physically can't. Record your time." },
        ]
      },
      {
        day: 30, label: "Day 30 — Take your After Photo 📸", type: "rest", exercises: []
      },
    ]
  }
];

const TYPE_STYLES = {
  strength: { bg: "from-orange-500 to-red-600", label: "💪 Strength", icon: "🔥" },
  cardio: { bg: "from-blue-500 to-cyan-500", label: "🏃 Cardio", icon: "⚡" },
  football: { bg: "from-green-500 to-emerald-600", label: "⚽ Football", icon: "⚽" },
  rest: { bg: "from-gray-500 to-gray-600", label: "😴 Rest Day", icon: "💤" },
};

export default function WorkoutPlan() {
  const [checked, setChecked] = useState({});
  const [activeWeek, setActiveWeek] = useState(0);
  const [expanded, setExpanded] = useState({});
  const [expandedEx, setExpandedEx] = useState({});

  useEffect(() => {
    const saved = localStorage.getItem("workout_checked_v2");
    if (saved) setChecked(JSON.parse(saved));
  }, []);

  const toggle = (key) => {
    const next = { ...checked, [key]: !checked[key] };
    setChecked(next);
    try { localStorage.setItem("workout_checked_v2", JSON.stringify(next)); } catch(e) {}
  };

  const totalDays = WEEKS.flatMap(w => w.days).length;
  const completedDays = WEEKS.flatMap(w => w.days).filter(d => checked[`day_${d.day}`]).length;
  const pct = Math.round((completedDays / totalDays) * 100);

  const week = WEEKS[activeWeek];

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0a0a0a 0%, #111827 50%, #0f172a 100%)",
      fontFamily: "'Barlow Condensed', 'Impact', sans-serif",
      color: "#fff",
      padding: "0 0 60px 0"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;600;700;800;900&family=Barlow:wght@400;500;600&display=swap');
        * { box-sizing: border-box; }
        .week-btn { transition: all 0.2s; }
        .week-btn:hover { transform: translateY(-2px); }
        .day-card { transition: all 0.25s; }
        .day-card:hover { transform: translateY(-3px); }
        .ex-img { transition: all 0.3s; }
        .tick-btn { transition: all 0.15s; cursor: pointer; border: none; background: none; }
        .tick-btn:active { transform: scale(0.9); }
        .progress-bar { transition: width 0.6s cubic-bezier(0.34, 1.56, 0.64, 1); }
        .ex-row:hover { background: rgba(255,255,255,0.05) !important; }
        .expand-btn { cursor: pointer; background: none; border: none; color: inherit; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: #f97316; border-radius: 2px; }
      `}</style>

      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)", padding: "30px 20px 20px", borderBottom: "3px solid #f97316" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
            <span style={{ fontSize: 36 }}>⚽</span>
            <div>
              <div style={{ fontSize: 11, letterSpacing: 4, color: "#f97316", textTransform: "uppercase", fontFamily: "Barlow, sans-serif" }}>Fit Footballers</div>
              <h1 style={{ margin: 0, fontSize: "clamp(26px, 6vw, 42px)", fontWeight: 900, letterSpacing: 1, lineHeight: 1 }}>30-DAY HOME<br/><span style={{ color: "#f97316" }}>WORKOUT PLAN</span></h1>
            </div>
          </div>
          <p style={{ fontFamily: "Barlow, sans-serif", color: "#9ca3af", margin: "8px 0 18px", fontSize: 14 }}>
            No gym. No excuses. Zero equipment needed. Built for footballers who want to get lean and fast. 🏆
          </p>

          {/* Progress */}
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontFamily: "Barlow, sans-serif", fontSize: 13, color: "#d1d5db" }}>{completedDays}/{totalDays} days done</span>
              <span style={{ fontFamily: "Barlow, sans-serif", fontSize: 13, color: "#f97316", fontWeight: 700 }}>{pct}%</span>
            </div>
            <div style={{ height: 10, background: "#1f2937", borderRadius: 5, overflow: "hidden" }}>
              <div className="progress-bar" style={{ height: "100%", width: `${pct}%`, background: "linear-gradient(90deg, #f97316, #ef4444)", borderRadius: 5 }} />
            </div>
          </div>
        </div>
      </div>

      {/* Week tabs */}
      <div style={{ maxWidth: 700, margin: "20px auto 0", padding: "0 16px" }}>
        <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 4 }}>
          {WEEKS.map((w, i) => (
            <button key={i} className="week-btn" onClick={() => setActiveWeek(i)} style={{
              padding: "8px 18px", borderRadius: 6, fontFamily: "Barlow Condensed, sans-serif",
              fontWeight: 800, fontSize: 14, letterSpacing: 1, cursor: "pointer", whiteSpace: "nowrap",
              border: activeWeek === i ? "2px solid #f97316" : "2px solid #374151",
              background: activeWeek === i ? "#f97316" : "#1f2937",
              color: activeWeek === i ? "#000" : "#9ca3af",
            }}>
              WEEK {i + 1}
            </button>
          ))}
        </div>

        {/* Week header */}
        <div style={{ margin: "16px 0 10px", padding: "14px 18px", background: "rgba(249,115,22,0.08)", borderLeft: "4px solid #f97316", borderRadius: "0 8px 8px 0" }}>
          <div style={{ fontSize: "clamp(18px, 4vw, 24px)", fontWeight: 900, letterSpacing: 0.5 }}>{week.label}</div>
          <div style={{ fontFamily: "Barlow, sans-serif", color: "#9ca3af", fontSize: 13, marginTop: 3 }}>{week.theme}</div>
        </div>

        {/* Days */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {week.days.map((day) => {
            const typeStyle = TYPE_STYLES[day.type];
            const isRest = day.type === "rest";
            const dayKey = `day_${day.day}`;
            const isDone = !!checked[dayKey];
            const isOpen = !!expanded[dayKey];

            return (
              <div key={day.day} className="day-card" style={{
                borderRadius: 12,
                overflow: "hidden",
                border: isDone ? "2px solid #22c55e" : "2px solid #1f2937",
                background: isDone ? "rgba(34,197,94,0.05)" : "#111827",
                opacity: isRest ? 0.7 : 1,
              }}>
                {/* Day header */}
                <div style={{
                  display: "flex", alignItems: "center", gap: 12, padding: "14px 16px",
                  background: `linear-gradient(135deg, rgba(0,0,0,0.4), rgba(0,0,0,0.2))`,
                  cursor: isRest ? "default" : "pointer",
                }} onClick={() => !isRest && setExpanded(e => ({ ...e, [dayKey]: !e[dayKey] }))}>
                  {/* Day number */}
                  <div style={{
                    width: 42, height: 42, borderRadius: 8, background: `linear-gradient(135deg, ${typeStyle.bg.replace("from-","").replace(" to-",",")}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 18, fontWeight: 900, flexShrink: 0,
                  }}>
                    {isDone ? "✅" : typeStyle.icon}
                  </div>

                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 16, fontWeight: 800, letterSpacing: 0.5 }}>Day {day.day} — {day.label}</div>
                    <div style={{ fontFamily: "Barlow, sans-serif", fontSize: 12, color: "#9ca3af" }}>
                      {typeStyle.label} {!isRest && `• ${day.exercises.length} exercises`}
                    </div>
                  </div>

                  {/* Tick or expand */}
                  {!isRest ? (
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      <button className="tick-btn" onClick={e => { e.stopPropagation(); toggle(dayKey); }} style={{
                        width: 32, height: 32, borderRadius: 8,
                        background: isDone ? "#22c55e" : "#1f2937",
                        border: isDone ? "none" : "2px solid #374151",
                        fontSize: 16, cursor: "pointer",
                        display: "flex", alignItems: "center", justifyContent: "center",
                      }}>
                        {isDone ? "✓" : "○"}
                      </button>
                      <span style={{ color: "#6b7280", fontSize: 18 }}>{isOpen ? "▲" : "▼"}</span>
                    </div>
                  ) : (
                    <div style={{
                      padding: "4px 12px", borderRadius: 20, background: "#1f2937",
                      fontFamily: "Barlow, sans-serif", fontSize: 12, color: "#6b7280"
                    }}>Rest up 💤</div>
                  )}
                </div>

                {/* Exercise list */}
                {!isRest && isOpen && (
                  <div style={{ padding: "0 16px 16px" }}>
                    {day.exercises.map((ex, ei) => {
                      const exKey = `${dayKey}_ex_${ei}`;
                      const exOpen = !!expandedEx[exKey];
                      return (
                        <div key={ei} className="ex-row" style={{
                          marginTop: 10, borderRadius: 10, overflow: "hidden",
                          background: "rgba(255,255,255,0.03)", border: "1px solid #1f2937"
                        }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", cursor: "pointer" }}
                               onClick={() => setExpandedEx(e => ({ ...e, [exKey]: !e[exKey] }))}>
                            <div style={{ flex: 1 }}>
                              <div style={{ fontWeight: 800, fontSize: 15, letterSpacing: 0.3 }}>{ex.name}</div>
                              <div style={{ fontFamily: "Barlow, sans-serif", fontSize: 12, color: "#f97316", marginTop: 2 }}>
                                {ex.sets} sets × {ex.reps} {typeof ex.reps === "number" ? "reps" : ""} &nbsp;|&nbsp; Rest: {ex.rest}
                              </div>
                            </div>
                            <span style={{ color: "#6b7280", fontSize: 14 }}>{exOpen ? "▲" : "▼"}</span>
                          </div>
                          {exOpen && (
                            <div style={{ padding: "0 14px 14px" }}>
                              <img
                                src={ex.img}
                                alt={ex.name}
                                className="ex-img"
                                style={{ width: "100%", height: 160, objectFit: "cover", borderRadius: 8, marginBottom: 10 }}
                                onError={e => { e.target.src = "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80"; }}
                              />
                              <div style={{
                                fontFamily: "Barlow, sans-serif", fontSize: 13,
                                background: "rgba(249,115,22,0.1)", borderLeft: "3px solid #f97316",
                                padding: "8px 12px", borderRadius: "0 6px 6px 0", color: "#d1d5db", lineHeight: 1.5
                              }}>
                                💡 <strong>Coach tip:</strong> {ex.tip}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}

                    {/* Mark complete button */}
                    <button onClick={() => toggle(dayKey)} style={{
                      marginTop: 14, width: "100%", padding: "12px",
                      borderRadius: 8, border: "none", cursor: "pointer",
                      background: isDone ? "rgba(34,197,94,0.15)" : "linear-gradient(135deg, #f97316, #ef4444)",
                      color: isDone ? "#22c55e" : "#fff",
                      fontFamily: "Barlow Condensed, sans-serif", fontWeight: 800,
                      fontSize: 16, letterSpacing: 1,
                    }}>
                      {isDone ? "✅ DAY COMPLETE — WELL DONE BRO!" : "✅ MARK DAY COMPLETE"}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer motivational */}
        <div style={{ marginTop: 30, padding: "20px", background: "rgba(249,115,22,0.08)", borderRadius: 12, border: "1px solid rgba(249,115,22,0.2)", textAlign: "center" }}>
          <div style={{ fontSize: 28, marginBottom: 8 }}>🏆</div>
          <div style={{ fontWeight: 900, fontSize: 20, letterSpacing: 0.5 }}>BUILT IN 30 DAYS.</div>
          <div style={{ fontFamily: "Barlow, sans-serif", color: "#9ca3af", fontSize: 13, marginTop: 6 }}>
            "The players who make it aren't the most talented. They're the ones who outwork everyone else when nobody is watching."
          </div>
        </div>
      </div>
    </div>
  );
}
