import { FormEvent, ReactNode, useRef, useState } from "react";
import {
  createBrowserRouter,
  Link,
  NavLink,
  RouterProvider,
  useLocation,
  useNavigate,
  useParams,
} from "react-router";

const A = "/assets";
const icons = {
  bell: `${A}/79a80.svg`,
  chevron: `${A}/6f605.svg`,
  home: `${A}/07afc.svg`,
  homeActive: `${A}/c5daf.svg`,
  tasks: `${A}/e3a9a.svg`,
  tasksActive: `${A}/97a9d.svg`,
  subjects: `${A}/ecdd8.svg`,
  subjectsActive: `${A}/99b60.svg`,
  book: `${A}/1e74e.svg`,
  settings: `${A}/cc501.svg`,
  logout: `${A}/d9751.svg`,
};

type Task = {
  id: string;
  title: string;
  description: string;
  difficulty: "Easy" | "Medium" | "Hard";
  status: "to-do" | "in-progress" | "completed";
  points: number;
  due: string;
};
type Subject = {
  id: string;
  code: string;
  title: string;
  professor: string;
  schedule: string;
  progress: number;
  grade: number;
  completed: number;
  total: number;
  nextDue: string;
  tasks: Task[];
};

const baseTasks: Task[] = [
  {
    id: "two-sum",
    title: "Two Sum",
    description: "Find two values that add up to a target.",
    difficulty: "Easy",
    status: "completed",
    points: 20,
    due: "Completed",
  },
  {
    id: "valid-parentheses",
    title: "Valid Parentheses",
    description: "Validate a sequence of nested delimiters.",
    difficulty: "Easy",
    status: "completed",
    points: 20,
    due: "Completed",
  },
  {
    id: "merge-intervals",
    title: "Merge Intervals",
    description: "Combine every overlapping interval in an input array.",
    difficulty: "Medium",
    status: "in-progress",
    points: 30,
    due: "Sep 30 · in 3 days",
  },
  {
    id: "binary-tree-traversal",
    title: "Binary Tree Traversal",
    description: "Implement iterative preorder traversal of a binary tree.",
    difficulty: "Medium",
    status: "to-do",
    points: 30,
    due: "Oct 04 · in 7 days",
  },
  {
    id: "shortest-path",
    title: "Shortest Path",
    description: "Find minimum path costs using Dijkstra’s algorithm.",
    difficulty: "Hard",
    status: "to-do",
    points: 40,
    due: "Oct 11 · in 14 days",
  },
  {
    id: "dynamic-programming-lab",
    title: "Dynamic Programming Lab",
    description: "Solve the bounded knapsack optimization problem.",
    difficulty: "Hard",
    status: "to-do",
    points: 40,
    due: "Oct 18 · in 21 days",
  },
];
const seeds = [
  [
    "cs-210",
    "CS 210",
    "Data Structures & Algorithms",
    "Prof. Mara Santos",
    "MWF · 9:00 AM",
    75,
    91,
    9,
    12,
    "Sep 30",
  ],
  [
    "cs-221",
    "CS 221",
    "Object-Oriented Programming",
    "Prof. Daniel Cruz",
    "TTh · 10:30 AM",
    70,
    88,
    7,
    10,
    "Oct 02",
  ],
  [
    "cs-230",
    "CS 230",
    "Database Management Systems",
    "Prof. Luis Reyes",
    "TTh · 1:30 PM",
    56,
    84,
    5,
    9,
    "Oct 05",
  ],
  [
    "ge-114",
    "GE 114",
    "Ethics in Technology",
    "Dr. Karen Sy",
    "Fri · 3:00 PM",
    86,
    94,
    6,
    7,
    "Oct 07",
  ],
  [
    "cs-240",
    "CS 240",
    "Computer Architecture",
    "Prof. Noel Garcia",
    "MWF · 4:00 PM",
    50,
    82,
    4,
    8,
    "Oct 10",
  ],
  [
    "math-205",
    "MATH 205",
    "Discrete Mathematics",
    "Dr. Pia Navarro",
    "MWF · 1:00 PM",
    100,
    97,
    8,
    8,
    "Complete",
  ],
] as const;
const subjects: Subject[] = seeds.map(
  ([id, code, title, professor, schedule, progress, grade, completed, total, nextDue], si) => ({
    id,
    code,
    title,
    professor,
    schedule,
    progress,
    grade,
    completed,
    total,
    nextDue,
    tasks: baseTasks.map((task, ti) => ({
      ...task,
      id: si ? `${task.id}-${id}` : task.id,
      title: si
        ? [
            `${title.split(" ")[0]} Foundations`,
            "Concept Check",
            "Applied Practice",
            "Guided Exercise",
            "Midterm Challenge",
            "Capstone Lab",
          ][ti]
        : task.title,
      description: si
        ? `Apply key concepts from ${title} in a focused exercise.`
        : task.description,
    })),
  }),
);
const subjectById = (id?: string) => subjects.find((s) => s.id === id) ?? subjects[0];
const taskById = (subject: Subject, id?: string) =>
  subject.tasks.find((t) => t.id === id) ?? subject.tasks[0];

function Brand({ dark = false }: { dark?: boolean }) {
  return (
    <Link to="/home" className={`brand ${dark ? "dark" : ""}`}>
      <span>GR</span>
      <b>GreyToRed</b>
    </Link>
  );
}
function Toast({ children, close }: { children: ReactNode; close: () => void }) {
  return (
    <div className="toast">
      <span>{children}</span>
      <button onClick={close}>×</button>
    </div>
  );
}
function Header({ title, eyebrow }: { title: string; eyebrow?: string }) {
  const [menu, setMenu] = useState(false),
    [notice, setNotice] = useState(false);
  return (
    <header className="app-header">
      <div className="header-brand">
        <Brand />
      </div>
      <div className="header-main">
        <div>
          {eyebrow && <small>{eyebrow}</small>}
          <h1>{title}</h1>
        </div>
        <div className="account">
          <button className="bell" onClick={() => setNotice(!notice)}>
            <img src={icons.bell} alt="Notifications" />
          </button>
          <button className="account-pill" onClick={() => setMenu(!menu)}>
            <i>AL</i>
            <span>
              <b>Alex Laureles</b>
              <small>Student · BSCS · 25-29019</small>
            </span>
            <img src={icons.chevron} alt="" />
          </button>
          {notice && (
            <div className="popover notice">
              <b>You’re all caught up.</b>
              <span>No new notifications.</span>
            </div>
          )}
          {menu && (
            <div className="popover">
              <Link to="/settings">Account settings</Link>
              <Link to="/">Sign out</Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
function Sidebar() {
  const location = useLocation(),
    navigate = useNavigate();
  const taskOpen = location.pathname === "/tasks" || location.pathname.includes("/tasks/");
  const subjectOpen =
    location.pathname.startsWith("/subjects") || location.pathname.startsWith("/leaderboard");
  return (
    <aside className="sidebar">
      <nav>
        <NavLink to="/home" className={({ isActive }) => `nav ${isActive ? "active" : ""}`}>
          <img src={location.pathname === "/home" ? icons.homeActive : icons.home} alt="" />
          <span>Home</span>
        </NavLink>
        <NavLink to="/tasks" className={`nav ${taskOpen ? "active" : ""}`}>
          <img src={taskOpen ? icons.tasksActive : icons.tasks} alt="" />
          <span>Tasks</span>
          <b>{taskOpen ? "⌄" : "›"}</b>
        </NavLink>
        {taskOpen && (
          <div className="subnav">
            {subjects[0].tasks.map((t) => (
              <Link to={`/subjects/cs-210/tasks/${t.id}`} key={t.id}>
                <img src={icons.book} alt="" />
                {t.title}
              </Link>
            ))}
          </div>
        )}
        <NavLink to="/subjects/cs-210" className={`nav ${subjectOpen ? "active" : ""}`}>
          <img src={subjectOpen ? icons.subjectsActive : icons.subjects} alt="" />
          <span>Subjects</span>
          <b>{subjectOpen ? "⌄" : "›"}</b>
        </NavLink>
        {subjectOpen && (
          <div className="subnav">
            {subjects.map((s) => (
              <Link
                className={location.pathname.includes(s.id) ? "active" : ""}
                to={`/subjects/${s.id}`}
                key={s.id}
              >
                <img src={icons.book} alt="" />
                {s.code}
              </Link>
            ))}
          </div>
        )}
      </nav>
      <footer>
        <NavLink to="/settings" className={({ isActive }) => `nav ${isActive ? "active" : ""}`}>
          <img src={icons.settings} alt="" />
          <span>Settings</span>
        </NavLink>
        <button className="nav" onClick={() => navigate("/")}>
          <img src={icons.logout} alt="" />
          <span>Log out</span>
        </button>
      </footer>
    </aside>
  );
}
function Shell({
  title,
  eyebrow,
  children,
  wide = false,
}: {
  title: string;
  eyebrow?: string;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <div className="portal">
      <Header title={title} eyebrow={eyebrow} />
      <div className="body">
        <Sidebar />
        <main className={`content ${wide ? "wide" : ""}`}>{children}</main>
      </div>
    </div>
  );
}
function Ring({ value, red = false }: { value: number; red?: boolean }) {
  return (
    <i
      className={`ring ${red ? "red" : ""}`}
      style={{ "--p": `${value * 3.6}deg` } as React.CSSProperties}
    >
      <b>{value}%</b>
    </i>
  );
}
function Badge({ children, kind = "neutral" }: { children: ReactNode; kind?: string }) {
  return <span className={`badge ${kind.toLowerCase()}`}>{children}</span>;
}

function AuthField({
  label,
  type = "text",
  placeholder,
  suffix,
}: {
  label: string;
  type?: string;
  placeholder: string;
  suffix?: string;
}) {
  const [show, setShow] = useState(false);
  return (
    <label className="field">
      <b>{label}</b>
      <span>
        <input
          required
          type={type === "password" && show ? "text" : type}
          placeholder={placeholder}
        />
        {suffix && <em>{suffix}</em>}
        {type === "password" && (
          <button type="button" onClick={() => setShow(!show)}>
            {show ? "Hide" : "Show"}
          </button>
        )}
      </span>
    </label>
  );
}
function SignIn() {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  return (
    <main className="auth">
      <form
        className="auth-card signin"
        onSubmit={(e) => {
          e.preventDefault();
          navigate("/home");
        }}
      >
        <div className="auth-logo">
          <span>GR</span>
          <div>
            <b>GreyToRed</b>
            <small>ACADEMIC PORTAL</small>
          </div>
        </div>
        <div className="auth-title">
          <h1>Sign In</h1>
          <p>Continue to your GreyToRed workspace</p>
        </div>
        <button type="button" className="google" onClick={() => navigate("/home")}>
          <img src={`${A}/39cb7.svg`} alt="" />
          Continue with UNC Google account
        </button>
        <div className="divider">or use your UNC email</div>
        <AuthField label="UNC Email" placeholder="your.name" suffix="@unc.edu" />
        <p className="help">ⓘ Just type your UNC username. We add @unc.edu for you.</p>
        <AuthField label="Password" type="password" placeholder="Enter your password" />
        <div className="options">
          <label>
            <input type="checkbox" /> Remember me
          </label>
          <button
            type="button"
            onClick={() =>
              setMessage("Password reset instructions would be sent to your UNC email.")
            }
          >
            Forgot password?
          </button>
        </div>
        <button className="primary">Sign In</button>
        <p className="auth-foot">
          New to GreyToRed? <Link to="/create-account">Create Account</Link>
        </p>
      </form>
      {message && <Toast close={() => setMessage("")}>{message}</Toast>}
    </main>
  );
}
function CreateAccount() {
  const navigate = useNavigate();
  return (
    <main className="auth">
      <form
        className="auth-card signup"
        onSubmit={(e) => {
          e.preventDefault();
          navigate("/home");
        }}
      >
        <div className="auth-logo small">
          <span>GR</span>
          <div>
            <b>GreyToRed</b>
            <small>ACADEMIC PORTAL</small>
          </div>
        </div>
        <div className="auth-title left">
          <h1>Create Account</h1>
          <p>Use your UNC email to get started.</p>
        </div>
        <button type="button" className="google" onClick={() => navigate("/home")}>
          <img src={`${A}/39cb7.svg`} alt="" />
          Sign up with UNC Google account
        </button>
        <div className="divider">or use your UNC email</div>
        <p className="label">YOUR ACCOUNT</p>
        <AuthField label="Username" placeholder="Choose a username" />
        <AuthField label="UNC Email" placeholder="your.name" suffix="@unc.edu" />
        <p className="help">Just your UNC username — we add @unc.edu for you.</p>
        <p className="label">PASSWORD</p>
        <AuthField label="Password" type="password" placeholder="At least 8 characters" />
        <div className="strength">
          <i />
          <i />
          <i />
          <span>Strength: Good</span>
        </div>
        <AuthField label="Confirm Password" type="password" placeholder="Repeat your password" />
        <p className="match">✓ Passwords match</p>
        <button className="primary">Create Account</button>
        <p className="auth-foot">
          Already have an account? <Link to="/">Sign In</Link>
        </p>
      </form>
    </main>
  );
}

function SubjectCard({ subject }: { subject: Subject }) {
  return (
    <article className="subject-card">
      <div className="split">
        <Badge kind="red">{subject.code}</Badge>
        <small>{subject.schedule}</small>
      </div>
      <div>
        <h3>{subject.title}</h3>
        <p>{subject.professor}</p>
      </div>
      <div className="split progress">
        <span>
          {subject.completed} of {subject.total} tasks
        </span>
        <b>{subject.progress}%</b>
      </div>
      <div className="track">
        <i style={{ width: `${subject.progress}%` }} />
      </div>
      <div className="split bottom">
        <span>
          {subject.nextDue === "Complete" ? "✓ All tasks complete" : `Next due ${subject.nextDue}`}
        </span>
        <Link to={`/subjects/${subject.id}`}>→</Link>
      </div>
    </article>
  );
}
function Home() {
  const navigate = useNavigate();
  const [sort, setSort] = useState("deadline");
  const list = [...subjects].sort((a, b) =>
    sort === "progress" ? b.progress - a.progress : a.nextDue.localeCompare(b.nextDue),
  );
  return (
    <Shell title="Home">
      <section className="summary">
        <div className="student">
          <i>AL</i>
          <div>
            <h2>Alex Michael Laureles</h2>
            <p>1st Year · BS Computer Science</p>
            <small>Student ID: 25-29019</small>
          </div>
        </div>
        <div className="metrics">
          <div>
            <Ring value={72} />
            <span>
              <b>Tasks completed</b>
              <small>39 of 54 tasks</small>
            </span>
          </div>
          <div>
            <Ring value={88} red />
            <span>
              <b>Grade</b>
              <small>Current standing</small>
            </span>
          </div>
        </div>
      </section>
      <section className="next">
        <div>
          <b>UP NEXT · IN PROGRESS</b>
          <h2>
            Merge Intervals <small>CS 210</small>
          </h2>
        </div>
        <div>
          <b>Due Sep 30</b>
          <small>In 3 days</small>
        </div>
        <button
          className="primary"
          onClick={() => navigate("/subjects/cs-210/tasks/merge-intervals")}
        >
          Continue task
        </button>
      </section>
      <div className="section-head">
        <div>
          <h2>Enrolled Subjects</h2>
          <p>6 subjects · First semester</p>
        </div>
        <div>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="deadline">Sort: Next deadline</option>
            <option value="progress">Sort: Progress</option>
          </select>
          <select>
            <option>Semester: First</option>
            <option>Semester: Second</option>
          </select>
        </div>
      </div>
      <section className="subject-grid">
        {list.map((s) => (
          <SubjectCard subject={s} key={s.id} />
        ))}
      </section>
    </Shell>
  );
}

function TaskCard({ task, subject }: { task: Task; subject: Subject }) {
  const navigate = useNavigate();
  return (
    <article className="task-card">
      <div>
        <Badge kind={task.difficulty}>{task.difficulty}</Badge>
        <Badge>Not started</Badge>
      </div>
      <div>
        <h3>{task.title}</h3>
        <p>{task.description}</p>
      </div>
      <small>◷ Due {task.due}</small>
      <footer>
        <b>{task.points} points</b>
        <button
          className="secondary"
          onClick={() => navigate(`/subjects/${subject.id}/tasks/${task.id}`)}
        >
          Open task
        </button>
      </footer>
    </article>
  );
}
function TaskCollection({
  subject,
  standalone = false,
}: {
  subject: Subject;
  standalone?: boolean;
}) {
  const navigate = useNavigate();
  const [filter, setFilter] = useState("all");
  const upcoming = subject.tasks.filter((t) => t.status === "to-do"),
    current = subject.tasks.find((t) => t.status === "in-progress"),
    completed = subject.tasks.filter((t) => t.status === "completed");
  return (
    <>
      <section className="summary subject-summary">
        <div>
          <Badge kind="red">{subject.code}</Badge>
          <h2>{standalone ? "Your tasks" : subject.title}</h2>
          <p>{standalone ? subject.title : `${subject.professor} · ${subject.schedule}`}</p>
        </div>
        {standalone ? (
          <div className="counts">
            <span>
              <b>{upcoming.length}</b>
              <small>To do</small>
            </span>
            <span>
              <b>{current ? 1 : 0}</b>
              <small>In progress</small>
            </span>
            <span>
              <b>{completed.length}</b>
              <small>Completed</small>
            </span>
          </div>
        ) : (
          <div className="metrics">
            <div>
              <Ring value={subject.progress} />
              <span>
                <b>{subject.code} tasks</b>
                <small>
                  {subject.completed} of {subject.total} done
                </small>
              </span>
            </div>
            <div>
              <Ring value={subject.grade} red />
              <span>
                <b>{subject.code} grade</b>
                <small>Current standing</small>
              </span>
            </div>
          </div>
        )}
      </section>
      <div className="tabs">
        {["all", "to-do", "in-progress", "completed"].map((x) => (
          <button className={filter === x ? "active" : ""} onClick={() => setFilter(x)} key={x}>
            {x === "all" ? "All" : x.replace("-", " ")}
          </button>
        ))}
        <span>Sorted by deadline</span>
      </div>
      {(filter === "all" || filter === "in-progress") && current && (
        <section>
          <p className="kicker">Continue where you left off</p>
          <article className="featured">
            <div>
              <Badge kind={current.difficulty}>{current.difficulty}</Badge>
              <Badge kind="progress">In progress</Badge>
            </div>
            <b>Due {current.due}</b>
            <div>
              <h2>{current.title}</h2>
              <p>{current.description}</p>
            </div>
            <footer>
              <span>{current.points} points</span>
              <button
                className="primary"
                onClick={() => navigate(`/subjects/${subject.id}/tasks/${current.id}`)}
              >
                Continue task
              </button>
            </footer>
          </article>
        </section>
      )}
      {(filter === "all" || filter === "to-do") && (
        <section>
          <p className="kicker">Upcoming</p>
          <div className="task-grid">
            {upcoming.map((t) => (
              <TaskCard task={t} subject={subject} key={t.id} />
            ))}
          </div>
        </section>
      )}
      {(filter === "all" || filter === "completed") && (
        <section className="completed">
          <h3>Completed tasks · {completed.length}</h3>
          {completed.map((t) => (
            <div key={t.id}>
              <span>
                <b>{t.title}</b>
                <small>
                  {t.difficulty} · Completed · {t.points} points
                </small>
              </span>
              <button
                className="secondary"
                onClick={() => navigate(`/subjects/${subject.id}/tasks/${t.id}`)}
              >
                Review solution
              </button>
            </div>
          ))}
        </section>
      )}
    </>
  );
}
function Tasks() {
  return (
    <Shell title="Tasks" eyebrow="Student workspace">
      <TaskCollection subject={subjects[0]} standalone />
    </Shell>
  );
}
function SubjectDetail() {
  const s = subjectById(useParams().subjectId);
  return (
    <Shell title="Subject Detail" eyebrow={`Subjects › ${s.code}`}>
      <TaskCollection subject={s} />
    </Shell>
  );
}

const templates: Record<string, string> = {
  java: `public class Solution {\n    public static void main(String[] args) {\n        // Write your solution here\n    }\n}`,
  python: `class Solution:\n    def solve(self, nums, target):\n        # Write your solution here\n        return []`,
  javascript: `function solve(nums, target) {\n  // Write your solution here\n  return [];\n}`,
};
function Compiler() {
  const { subjectId, taskId } = useParams(),
    subject = subjectById(subjectId),
    task = taskById(subject, taskId),
    navigate = useNavigate();
  const [lang, setLang] = useState("java"),
    [code, setCode] = useState(templates.java),
    [test, setTest] = useState(0),
    [ran, setRan] = useState(true),
    [toast, setToast] = useState("");
  const cases = [
      ["[2, 7, 11, 15]", "9", "[0, 1]"],
      ["[3, 2, 4]", "6", "[1, 2]"],
      ["[3, 3]", "6", "[0, 1]"],
    ],
    run = () => {
      setRan(false);
      setTimeout(() => setRan(true), 350);
    };
  return (
    <Shell title="Task Compiler" wide>
      <div className="crumb">
        <span>
          Subjects › {subject.code} › <b>{task.title}</b>
        </span>
        <span>✓ All changes saved</span>
      </div>
      <div className="compiler">
        <section className="problem">
          <div>
            <Badge kind={task.difficulty}>{task.difficulty}</Badge>
            <Badge kind="red">{subject.code}</Badge>
            <Badge>{task.points} points</Badge>
          </div>
          <h2>{task.title}</h2>
          <h3>Description</h3>
          <p>
            {task.description} Given an array and a target, return the matching indices. You may
            assume exactly one solution exists.
          </p>
          <h3>Constraints</h3>
          <pre>
            2 ≤ nums.length ≤ 10⁴{"\n"}−10⁹ ≤ nums[i] ≤ 10⁹{"\n"}Only one valid answer exists.
          </pre>
          <h3>Test cases</h3>
          <div className="test-tabs">
            {cases.map((_, i) => (
              <button className={test === i ? "active" : ""} onClick={() => setTest(i)} key={i}>
                Test case {i + 1}
                {test === i ? " ✓" : ""}
              </button>
            ))}
          </div>
          <div className="sample">
            <small>Input</small>
            <pre>
              nums = {cases[test][0]}
              {"\n"}target = {cases[test][1]}
            </pre>
            <small>
              Expected &nbsp; <b>{cases[test][2]}</b>
            </small>
          </div>
          <p className="info">ⓘ Your submission is evaluated against 12 hidden test cases.</p>
        </section>
        <section className="editor-panel">
          <div className="editor">
            <div className="editor-top">
              <span>⌘ Solution.{lang === "java" ? "java" : lang === "python" ? "py" : "js"}</span>
              <select
                value={lang}
                onChange={(e) => {
                  setLang(e.target.value);
                  setCode(templates[e.target.value]);
                }}
              >
                <option value="java">Java 17</option>
                <option value="python">Python 3</option>
                <option value="javascript">JavaScript</option>
              </select>
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onKeyDown={(e) => {
                if ((e.ctrlKey || e.metaKey) && e.key === "Enter") run();
              }}
              spellCheck={false}
            />
            <div className="editor-status">
              Ln {code.split("\n").length}, Col 1 <span>Spaces: 4 · UTF-8</span>
            </div>
          </div>
          <div className="output-head">
            <h3>Output</h3>
            {ran && <span>✓ Sample test passed</span>}
          </div>
          <div className="outputs">
            <div className={ran ? "passed" : ""}>
              <small>Your output</small>
              <pre>{ran ? cases[test][2] : "Running…"}</pre>
            </div>
            <div>
              <small>Expected output</small>
              <pre>{cases[test][2]}</pre>
            </div>
          </div>
          <p className="diagnostics">Runtime 1 ms &nbsp; Memory 42.1 MB &nbsp; Last run just now</p>
          <div className="compiler-actions">
            <span>Hidden tests run on submission.</span>
            <div>
              <button className="secondary" onClick={run}>
                Run · Ctrl+Enter
              </button>
              <button
                className="primary"
                onClick={() => {
                  setToast("Submission accepted. Opening leaderboard…");
                  setTimeout(() => navigate(`/leaderboard/${subject.id}/${task.id}`), 550);
                }}
              >
                Submit for grading →
              </button>
            </div>
          </div>
        </section>
      </div>
      {toast && <Toast close={() => setToast("")}>{toast}</Toast>}
    </Shell>
  );
}

const leaders = [
  ["Mikaela Reyes", "Sep 18 · 9:14 AM", "38 ms", 100],
  ["Noah Villanueva", "Sep 18 · 9:18 AM", "41 ms", 98],
  ["Sofia Mendoza", "Sep 18 · 9:21 AM", "44 ms", 96],
  ["Ethan Garcia", "Sep 18 · 9:27 AM", "49 ms", 94],
  ["Alex Laureles", "Sep 18 · 9:32 AM", "52 ms", 92],
  ["Camille Tan", "Sep 18 · 9:36 AM", "55 ms", 90],
  ["Liam Santos", "Sep 18 · 9:44 AM", "61 ms", 88],
  ["Zoe Ramos", "Sep 18 · 9:51 AM", "65 ms", 86],
] as const;
function Leaderboard() {
  const { subjectId, taskId } = useParams(),
    subject = subjectById(subjectId),
    task = taskById(subject, taskId),
    mine = useRef<HTMLDivElement>(null);
  const [help, setHelp] = useState(false),
    [page, setPage] = useState(1);
  const jump = () => mine.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  return (
    <Shell title="Leaderboard" eyebrow={`${subject.code} · ${subject.title}`}>
      <section className="leader">
        <div className="leader-top">
          <Link className="secondary" to={`/subjects/${subject.id}/tasks/${task.id}`}>
            ← Back to Submissions
          </Link>
          <button className="secondary" onClick={() => setHelp(true)}>
            ⓘ How ranking works
          </button>
        </div>
        <h2>
          {task.title} · {subject.code}
        </h2>
        <p>42 submissions</p>
        <div className="leader-table">
          <div className="leader-head">
            <span>Rank</span>
            <span>Student</span>
            <span>Submitted at</span>
            <span>Compile time</span>
            <span>Score</span>
          </div>
          {leaders.map((x, i) => (
            <div
              ref={i === 4 ? mine : undefined}
              className={`leader-row r${i + 1} ${i === 4 ? "mine" : ""}`}
              key={x[0]}
            >
              <b>{String(i + 1).padStart(2, "0")}</b>
              <strong>
                {x[0]}
                {i === 4 && <em>YOU</em>}
              </strong>
              <span>{x[1]}</span>
              <span>{x[2]}</span>
              <b>{x[3]}</b>
            </div>
          ))}
        </div>
        <div className="pagination">
          <span>
            Showing {(page - 1) * 8 + 1}–{Math.min(page * 8, 42)} of 42
          </span>
          <button className="secondary" onClick={jump}>
            Go to my page
          </button>
          <div>
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <button className={page === n ? "active" : ""} onClick={() => setPage(n)} key={n}>
                {n}
              </button>
            ))}
          </div>
        </div>
        <h3>Your performance</h3>
        <div className="performance">
          <div>
            <small>Current rank</small>
            <strong>#05</strong>
            <span>of 42 submissions</span>
            <b>Score 92</b>
          </div>
          <div>
            <small>Progress to next rank</small>
            <strong>2 points behind rank 4</strong>
            <span>92 / 94 points</span>
            <i>
              <b />
            </i>
          </div>
        </div>
      </section>
      <div className="standing">
        <b>You: #05</b>
        <strong>Score 92</strong>
        <span>· 2 points behind #04</span>
        <button onClick={jump}>Jump to my rank</button>
      </div>
      {help && (
        <div className="modal-bg" onClick={() => setHelp(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="close" onClick={() => setHelp(false)}>
              ×
            </button>
            <h2>How ranking works</h2>
            <p>
              Rankings prioritize score, then use compile time and submission time as tie-breakers.
              Your position updates after every graded submission.
            </p>
            <button className="primary" onClick={() => setHelp(false)}>
              Got it
            </button>
          </div>
        </div>
      )}
    </Shell>
  );
}
function Settings() {
  const [saved, setSaved] = useState(false);
  return (
    <Shell title="Settings" eyebrow="Student workspace">
      <form
        className="settings"
        onSubmit={(e) => {
          e.preventDefault();
          setSaved(true);
        }}
      >
        <div className="student">
          <i>AL</i>
          <div>
            <h2>Profile settings</h2>
            <p>Manage your student profile and notifications.</p>
          </div>
        </div>
        <label>
          Display name
          <input defaultValue="Alex Laureles" />
        </label>
        <label>
          UNC email
          <input defaultValue="alex.laureles@unc.edu" disabled />
        </label>
        <label>
          Preferred language
          <select defaultValue="java">
            <option value="java">Java 17</option>
            <option value="python">Python 3</option>
            <option value="javascript">JavaScript</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" defaultChecked /> Email me about approaching deadlines
        </label>
        <button className="primary">Save changes</button>
      </form>
      {saved && <Toast close={() => setSaved(false)}>Settings saved.</Toast>}
    </Shell>
  );
}
function NotFound() {
  return (
    <main className="not-found">
      <Brand dark />
      <h1>Page not found</h1>
      <p>The page you requested doesn’t exist.</p>
      <Link className="primary" to="/home">
        Return home
      </Link>
    </main>
  );
}

const router = createBrowserRouter([
  { path: "/", Component: SignIn },
  { path: "/create-account", Component: CreateAccount },
  { path: "/home", Component: Home },
  { path: "/tasks", Component: Tasks },
  { path: "/subjects/:subjectId", Component: SubjectDetail },
  { path: "/subjects/:subjectId/tasks/:taskId", Component: Compiler },
  { path: "/leaderboard/:subjectId/:taskId", Component: Leaderboard },
  { path: "/settings", Component: Settings },
  { path: "*", Component: NotFound },
]);
export default function App() {
  return <RouterProvider router={router} />;
}
