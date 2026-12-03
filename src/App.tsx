import { FormEvent, useMemo, useState } from "react";

const A = "/assets";

type Page = "signin" | "signup" | "home" | "tasks" | "subject" | "task" | "settings";
type Subject = {
  code: string;
  name: string;
  professor: string;
  schedule: string;
  completed: number;
  total: number;
  grade: number;
  next: string;
  days: string;
};

const subjects: Subject[] = [
  { code: "CS 210", name: "Data Structures & Algorithms", professor: "Prof. Mara Santos", schedule: "MWF · 9:00 AM", completed: 9, total: 12, grade: 91, next: "Sep 30", days: "In 3 days" },
  { code: "CS 221", name: "Object-Oriented Programming", professor: "Prof. Daniel Cruz", schedule: "TTh · 10:30 AM", completed: 7, total: 10, grade: 88, next: "Oct 02", days: "In 5 days" },
  { code: "CS 230", name: "Database Management Systems", professor: "Prof. Luis Reyes", schedule: "TTh · 1:30 PM", completed: 5, total: 9, grade: 84, next: "Oct 05", days: "In 8 days" },
  { code: "GE 114", name: "Ethics in Technology", professor: "Dr. Karen Sy", schedule: "Fri · 3:00 PM", completed: 6, total: 7, grade: 94, next: "Oct 07", days: "In 10 days" },
  { code: "CS 240", name: "Computer Architecture", professor: "Prof. Noel Garcia", schedule: "MWF · 4:00 PM", completed: 4, total: 8, grade: 82, next: "Oct 10", days: "In 13 days" },
  { code: "MATH 205", name: "Discrete Mathematics", professor: "Dr. Pia Navarro", schedule: "MWF · 1:00 PM", completed: 8, total: 8, grade: 100, next: "Complete", days: "All tasks complete" },
];

const tasks = [
  { name: "Merge Intervals", detail: "Combine every overlapping interval in an input array.", difficulty: "Medium", status: "In progress", due: "Sep 30 · in 3 days", points: 30 },
  { name: "Binary Tree Traversal", detail: "Implement iterative preorder traversal of a binary tree.", difficulty: "Medium", status: "Not started", due: "Oct 04 · in 7 days", points: 30 },
  { name: "Shortest Path", detail: "Find minimum path costs using Dijkstra’s algorithm.", difficulty: "Hard", status: "Not started", due: "Oct 11 · in 14 days", points: 40 },
  { name: "Dynamic Programming Lab", detail: "Solve the bounded knapsack optimization problem.", difficulty: "Hard", status: "Not started", due: "Oct 18 · in 21 days", points: 40 },
  { name: "Two Sum", detail: "Find two values whose sum matches the target.", difficulty: "Easy", status: "Completed", due: "Completed Sep 12", points: 20 },
  { name: "Valid Parentheses", detail: "Validate a sequence of brackets using a stack.", difficulty: "Easy", status: "Completed", due: "Completed Sep 18", points: 20 },
];

const icons = {
  bell: `${A}/79a80.svg`,
  chevron: `${A}/6f605.svg`,
  home: `${A}/6888f.svg`,
  homeDark: `${A}/07afc.svg`,
  tasks: `${A}/e3a9a.svg`,
  subjects: `${A}/ecdd8.svg`,
  subjectsActive: `${A}/88720.svg`,
  settings: `${A}/cc501.svg`,
  logout: `${A}/d9751.svg`,
  arrow: `${A}/44ac8.svg`,
  deadline: `${A}/5151c.svg`,
  track: `${A}/5e5b9.svg`,
  taskProgress: `${A}/ca481.svg`,
  gradeProgress: `${A}/3c457.svg`,
};

function Brand({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`brand ${dark ? "brand-dark" : ""}`}>
      <span className="brand-mark">GR</span>
      <span>
        <b>GreyToRed</b>
        {dark && <small>ACADEMIC PORTAL</small>}
      </span>
    </div>
  );
}

function AuthPage({ page, navigate }: { page: "signin" | "signup"; navigate: (p: Page) => void }) {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(false);
  const [modal, setModal] = useState<"success" | "exists" | null>(null);
  const [notice, setNotice] = useState("");
  const signup = page === "signup";
  const valid = password.length >= 8 && password === confirm;

  function submit(e: FormEvent) {
    e.preventDefault();
    if (signup) setModal("success");
    else navigate("home");
  }

  return (
    <main className="auth">
      <div className="auth-shade" />
      <form className={`auth-card ${signup ? "signup-card" : ""}`} onSubmit={submit}>
        <Brand dark />
        <div className="auth-heading">
          <h1>{signup ? "Create Account" : "Sign In"}</h1>
          <p>{signup ? "Use your UNC email to get started." : "Continue to your GreyToRed workspace"}</p>
        </div>
        <button className="google-button" type="button" onClick={() => signup ? setModal("success") : navigate("home")}>
          <img src={`${A}/39cb7.svg`} alt="" /> {signup ? "Sign up with UNC Google account" : "Continue with UNC Google account"}
        </button>
        <div className="divider"><span />or use your UNC email<span /></div>

        {signup && (
          <>
            <SectionLabel>YOUR ACCOUNT</SectionLabel>
            <Field label="Username" icon={`${A}/98244.svg`} placeholder="Choose a username" required />
          </>
        )}
        <Field label="UNC Email" icon={`${A}/${signup ? "0e576" : "be304"}.svg`} placeholder="your.name" suffix="@unc.edu" required />
        <p className="field-help">{signup ? "Just your UNC username — we add @unc.edu for you." : "ⓘ  Just type your UNC username. We add @unc.edu for you."}</p>

        {signup && <SectionLabel>PASSWORD</SectionLabel>}
        <Field label="Password" icon={`${A}/${signup ? "124de" : "31169"}.svg`} placeholder="Enter your password" type={show ? "text" : "password"} value={password} onChange={setPassword} action={<button type="button" onClick={() => setShow(!show)} aria-label="Show password"><img src={`${A}/${signup ? "3c6c9" : "88c54"}.svg`} alt="" /></button>} required />
        {signup && (
          <>
            <div className={`strength ${password.length >= 8 ? "good" : ""}`}><span /><span /><span /></div>
            <p className="field-help strength-copy">{password.length >= 8 ? "Use at least 8 characters.                         Strength: Good" : "Use at least 8 characters."}</p>
            <Field label="Confirm Password" icon={`${A}/124de.svg`} placeholder="Confirm password" type={show ? "text" : "password"} value={confirm} onChange={setConfirm} action={<button type="button" onClick={() => setShow(!show)} aria-label="Show password"><img src={`${A}/3c6c9.svg`} alt="" /></button>} required />
            {confirm && <p className={`match ${valid ? "" : "error"}`}>{valid ? "✓  Passwords match" : "Passwords do not match yet"}</p>}
          </>
        )}

        {!signup && (
          <div className="signin-options">
            <label><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} /> Remember me</label>
            <button type="button" className="link" onClick={() => setNotice("Password reset instructions have been sent.")}>Forgot password?</button>
          </div>
        )}
        {notice && <p className="notice">{notice}</p>}
        <button className="primary auth-submit" type="submit" disabled={signup && !valid}>{signup ? "Create Account" : "Sign In"}</button>
        <p className="auth-switch">
          {signup ? "Already have an account?" : "New to GreyToRed?"}{" "}
          <button className="link" type="button" onClick={() => navigate(signup ? "signin" : "signup")}>{signup ? "Sign In" : "Create Account"}</button>
        </p>
      </form>
      {modal && <Confirmation type={modal} close={() => setModal(null)} navigate={navigate} />}
    </main>
  );
}

function SectionLabel({ children }: { children: string }) {
  return <div className="section-label"><span>{children}</span><i /></div>;
}

function Field({ label, icon, placeholder, suffix, type = "text", value, onChange, action, required }: {
  label: string; icon: string; placeholder: string; suffix?: string; type?: string; value?: string;
  onChange?: (v: string) => void; action?: React.ReactNode; required?: boolean;
}) {
  return (
    <label className="field">
      <span>{label}</span>
      <div>
        <img src={icon} alt="" />
        <input type={type} placeholder={placeholder} value={value} onChange={(e) => onChange?.(e.target.value)} required={required} />
        {suffix && <b>{suffix}</b>}
        {action}
      </div>
    </label>
  );
}

function Confirmation({ type, close, navigate }: { type: "success" | "exists"; close: () => void; navigate: (p: Page) => void }) {
  const success = type === "success";
  return (
    <div className="modal-layer" role="dialog" aria-modal="true">
      <div className="confirmation">
        <button className="modal-close" onClick={close} aria-label="Close"><img src={`${A}/c7886.svg`} alt="" /></button>
        <div className={`confirmation-icon ${success ? "" : "warning"}`}><img src={`${A}/${success ? "148c9" : "968f3"}.svg`} alt="" /></div>
        <h2>{success ? "Account created successfully" : "Account already exists"}</h2>
        <p>{success ? "Your account has been created successfully." : <>An account with this UNC email already exists.<br />Sign in or reset your password to continue.</>}</p>
        <button className="secondary wide" onClick={() => navigate(success ? "home" : "signin")}>{success ? "Continue to the website" : "Sign In"}</button>
      </div>
    </div>
  );
}

function Header({ page, subject, onMenu, notify }: { page: Page; subject: Subject; onMenu: () => void; notify: () => void }) {
  return (
    <header className="app-header">
      <button className="mobile-menu" onClick={onMenu} aria-label="Open menu">☰</button>
      <div className="header-brand"><Brand /></div>
      <div className="page-title">
        {page === "subject" && <small>Subjects　›　{subject.code}</small>}
        <b>{page === "subject" ? "Subject Detail" : page === "task" ? "Task Workspace" : page === "settings" ? "Settings" : page === "tasks" ? "Tasks" : "Home"}</b>
      </div>
      <div className="account-controls">
        <button className="notification" onClick={notify}><img src={icons.bell} alt="Notifications" /></button>
        <button className="account-pill" onClick={notify}>
          <span>AL</span><span><b>Alex Laureles</b><small>Student · BSCS · 25-29019</small></span><img src={icons.chevron} alt="" />
        </button>
      </div>
    </header>
  );
}

function Sidebar({ page, subject, open, navigate, chooseSubject }: { page: Page; subject: Subject; open: boolean; navigate: (p: Page) => void; chooseSubject: (s: Subject) => void }) {
  const subjectMode = page === "subject";
  return (
    <aside className={`sidebar ${open ? "open" : ""}`}>
      <nav>
        <NavButton active={page === "home"} icon={page === "home" ? icons.home : icons.homeDark} onClick={() => navigate("home")}>Home</NavButton>
        <NavButton active={page === "tasks" || page === "task"} icon={icons.tasks} arrow onClick={() => navigate("tasks")}>Tasks</NavButton>
        <NavButton active={subjectMode} icon={subjectMode ? icons.subjectsActive : icons.subjects} arrow onClick={() => chooseSubject(subjects[0])}>Subjects</NavButton>
        {subjectMode && <div className="subject-nav">{subjects.map((s) => <button className={s.code === subject.code ? "active" : ""} onClick={() => chooseSubject(s)} key={s.code}>{s.code}</button>)}</div>}
      </nav>
      <div className="sidebar-footer">
        <NavButton active={page === "settings"} icon={icons.settings} onClick={() => navigate("settings")}>Settings</NavButton>
        <NavButton icon={icons.logout} onClick={() => navigate("signin")}>Log out</NavButton>
      </div>
    </aside>
  );
}

function NavButton({ active, icon, arrow, onClick, children }: { active?: boolean; icon: string; arrow?: boolean; onClick: () => void; children: string }) {
  return <button className={`nav-button ${active ? "active" : ""}`} onClick={onClick}><img src={icon} alt="" /><span>{children}</span>{arrow && <b>{active ? "⌄" : "›"}</b>}</button>;
}

function Ring({ value, red = false, label, sub }: { value: number; red?: boolean; label: string; sub: string }) {
  return <div className="metric"><div className="ring"><img src={icons.track} alt="" /><img src={red ? icons.gradeProgress : icons.taskProgress} alt="" /><b>{value}%</b></div><span><b>{label}</b><small>{sub}</small></span></div>;
}

function Home({ chooseSubject, openTask }: { chooseSubject: (s: Subject) => void; openTask: (name: string) => void }) {
  const [sort, setSort] = useState("deadline");
  const ordered = useMemo(() => sort === "progress" ? [...subjects].sort((a, b) => b.completed / b.total - a.completed / a.total) : subjects, [sort]);
  return (
    <div className="content">
      <section className="summary-card">
        <div className="student-summary"><span>AL</span><div><h2>Alex Michael Laureles</h2><p>1st Year · BS Computer Science</p><small>Student ID: 25-29019</small></div></div>
        <div className="metrics"><Ring value={72} label="Tasks completed" sub="39 of 54 tasks" /><Ring value={88} red label="Grade" sub="Current standing" /></div>
      </section>
      <section className="up-next"><div><small>UP NEXT · IN PROGRESS</small><h2>Merge Intervals <span>CS 210</span></h2></div><div><b>Due Sep 30</b><small>In 3 days</small></div><button className="primary" onClick={() => openTask("Merge Intervals")}>Continue task</button></section>
      <div className="section-heading"><div><h2>Enrolled Subjects</h2><p>6 subjects · First semester</p></div><div className="filters"><select value={sort} onChange={(e) => setSort(e.target.value)}><option value="deadline">Sort: Next deadline</option><option value="progress">Sort: Progress</option></select><select><option>Semester: First</option><option>Semester: Second</option></select></div></div>
      <div className="subject-grid">{ordered.map((s) => <SubjectCard subject={s} choose={chooseSubject} key={s.code} />)}</div>
    </div>
  );
}

function SubjectCard({ subject: s, choose }: { subject: Subject; choose: (s: Subject) => void }) {
  const percent = Math.round(s.completed / s.total * 100);
  return (
    <button className="subject-card" onClick={() => choose(s)}>
      <div className="card-top"><span>{s.code}</span><small>{s.schedule}</small></div>
      <h3>{s.name}</h3><p>{s.professor}</p>
      <div className="completion-label"><span>{s.completed} of {s.total} tasks</span><b className={percent === 100 ? "green" : ""}>{percent}%</b></div>
      <div className="progress"><i style={{ width: `${percent}%` }} className={percent === 100 ? "green-bg" : ""} /></div>
      <div className="card-bottom"><span><b>{percent === 100 ? "✓  All tasks complete" : `Next due ${s.next}`}</b>{percent < 100 && <small>{s.days}</small>}</span><i><img src={icons.arrow} alt="" /></i></div>
    </button>
  );
}

function SubjectDetail({ subject, openTask }: { subject: Subject; openTask: (name: string) => void }) {
  const [filter, setFilter] = useState("All");
  const [completedOpen, setCompletedOpen] = useState(false);
  const visible = tasks.filter((t) => filter === "All" || (filter === "To do" ? t.status === "Not started" : t.status === filter));
  const upcoming = visible.filter((t) => t.status === "Not started");
  const current = visible.find((t) => t.status === "In progress");
  return (
    <div className="content subject-detail">
      <section className="summary-card subject-summary"><div><span className="badge">{subject.code}</span><h1>{subject.name}</h1><p>{subject.professor} · {subject.schedule}</p></div><div className="metrics"><Ring value={Math.round(subject.completed / subject.total * 100)} label={`${subject.code} tasks`} sub={`${subject.completed} of ${subject.total} done`} /><Ring value={subject.grade} red label={`${subject.code} grade`} sub="Current standing" /></div></section>
      <div className="task-filters"><div>{["All", "To do", "In progress", "Completed"].map((f) => <button className={filter === f ? "active" : ""} onClick={() => setFilter(f)} key={f}>{f}</button>)}</div><small>Sorted by deadline</small></div>
      {current && <><p className="eyebrow">Continue where you left off</p><TaskHero task={current} openTask={openTask} /></>}
      {upcoming.length > 0 && <><p className="eyebrow">Upcoming</p><div className="task-grid">{upcoming.map((t) => <TaskCard task={t} openTask={openTask} key={t.name} />)}</div></>}
      {(filter === "All" || filter === "Completed") && <div className="completed-box"><button onClick={() => setCompletedOpen(!completedOpen)}><span><b>Completed tasks</b><small>Two Sum · Valid Parentheses</small></span><span>{completedOpen ? "Hide" : "Show"} completed　⌄</span></button>{completedOpen && <div className="completed-list">{tasks.filter((t) => t.status === "Completed").map((t) => <span key={t.name}>✓ {t.name} · {t.points} points</span>)}</div>}</div>}
    </div>
  );
}

function TaskHero({ task, openTask }: { task: typeof tasks[0]; openTask: (n: string) => void }) {
  return <article className="task-hero"><div className="task-card-top"><span><i className="medium">Medium</i><i className="in-progress">In progress</i></span><b>Due {task.due}</b></div><h2>{task.name}</h2><p>{task.detail}</p><div><span>{task.points} points</span><button className="primary" onClick={() => openTask(task.name)}>Continue task</button></div></article>;
}

function TaskCard({ task, openTask }: { task: typeof tasks[0]; openTask: (n: string) => void }) {
  return <article className="task-card"><div><i className={task.difficulty.toLowerCase()}>{task.difficulty}</i><i>{task.status}</i></div><h3>{task.name}</h3><p>{task.detail}</p><small><img src={icons.deadline} alt="" /> Due {task.due}</small><footer><span>{task.points} points</span><button className="secondary" onClick={() => openTask(task.name)}>Open task</button></footer></article>;
}

function TasksPage({ openTask }: { openTask: (n: string) => void }) {
  const [filter, setFilter] = useState("All");
  const shown = tasks.filter((t) => filter === "All" || t.status === filter);
  return <div className="content"><div className="section-heading"><div><h1>My Tasks</h1><p>Track assignments across all enrolled subjects.</p></div></div><div className="task-filters"><div>{["All", "Not started", "In progress", "Completed"].map((f) => <button className={filter === f ? "active" : ""} onClick={() => setFilter(f)} key={f}>{f}</button>)}</div></div><div className="task-grid tasks-page-grid">{shown.map((t) => <TaskCard task={t} openTask={openTask} key={t.name} />)}</div></div>;
}

function TaskWorkspace({ name, back }: { name: string; back: () => void }) {
  const task = tasks.find((t) => t.name === name) || tasks[0];
  const [code, setCode] = useState("// Write your solution here\nfunction solve(input) {\n  return input;\n}");
  const [output, setOutput] = useState("Ready to run your solution.");
  return <div className="content"><button className="back-link" onClick={back}>← Back to tasks</button><section className="task-workspace"><div className="problem"><span className="badge">CS 210 · {task.points} points</span><h1>{task.name}</h1><p>{task.detail}</p><h3>Instructions</h3><p>Implement a clear, efficient solution. Run your code to check the included examples, then submit it for grading.</p><div className="example"><b>Example input</b><code>[[1,3], [2,6], [8,10]]</code><b>Expected output</b><code>[[1,6], [8,10]]</code></div></div><div className="editor"><div><b>solution.js</b><button className="secondary" onClick={() => setOutput("All sample tests passed.")}>Run · Ctrl+Enter</button></div><textarea value={code} onChange={(e) => setCode(e.target.value)} spellCheck={false} /><div className="console"><b>Output</b><p>{output}</p></div><button className="primary" onClick={() => setOutput("Submitted successfully. Your score will appear shortly.")}>Submit for grading →</button></div></section></div>;
}

function SettingsPage() {
  const [saved, setSaved] = useState(false);
  const [notifications, setNotifications] = useState(true);
  return <div className="content"><section className="settings-card"><h1>Account Settings</h1><p>Manage your profile and portal preferences.</p><div className="settings-row"><span className="avatar-large">AL</span><div><b>Alex Michael Laureles</b><small>25-29019 · BS Computer Science</small></div></div><label>Display name<input defaultValue="Alex Laureles" /></label><label>UNC email<input value="alex.laureles@unc.edu" disabled /></label><label className="toggle-row"><span><b>Deadline notifications</b><small>Receive reminders for upcoming tasks.</small></span><input type="checkbox" checked={notifications} onChange={(e) => setNotifications(e.target.checked)} /></label><button className="primary" onClick={() => setSaved(true)}>Save changes</button>{saved && <span className="saved">Changes saved successfully.</span>}</section></div>;
}

export default function App() {
  const initial = (location.hash.replace("#/", "") || "signin") as Page;
  const [page, setPage] = useState<Page>(["signin", "signup", "home", "tasks", "subject", "task", "settings"].includes(initial) ? initial : "signin");
  const [subject, setSubject] = useState(subjects[0]);
  const [task, setTask] = useState("Merge Intervals");
  const [menu, setMenu] = useState(false);
  const [toast, setToast] = useState("");

  function navigate(next: Page) {
    setPage(next); setMenu(false); location.hash = `/${next}`; window.scrollTo(0, 0);
  }
  function chooseSubject(next: Subject) { setSubject(next); navigate("subject"); }
  function openTask(name: string) { setTask(name); navigate("task"); }

  if (page === "signin" || page === "signup") return <AuthPage page={page} navigate={navigate} />;
  return (
    <div className="portal">
      <Header page={page} subject={subject} onMenu={() => setMenu(!menu)} notify={() => { setToast("You’re all caught up."); window.setTimeout(() => setToast(""), 2400); }} />
      <Sidebar page={page} subject={subject} open={menu} navigate={navigate} chooseSubject={chooseSubject} />
      <main className="workspace">
        {page === "home" && <Home chooseSubject={chooseSubject} openTask={openTask} />}
        {page === "tasks" && <TasksPage openTask={openTask} />}
        {page === "subject" && <SubjectDetail subject={subject} openTask={openTask} />}
        {page === "task" && <TaskWorkspace name={task} back={() => navigate("subject")} />}
        {page === "settings" && <SettingsPage />}
      </main>
      {toast && <div className="toast">{toast}</div>}
      {menu && <button className="menu-scrim" onClick={() => setMenu(false)} aria-label="Close menu" />}
    </div>
  );
}
