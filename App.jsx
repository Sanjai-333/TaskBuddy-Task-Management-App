import React, { useEffect, useMemo, useState } from "react";
import {
  Activity, CalendarDays, Check, CheckCircle2, Circle, ClipboardList,
  Clock3, LayoutDashboard, ListTodo, Plus, Search, Sparkles, Target,
  Trash2, Pencil, X, Flag, Tag, Menu
} from "lucide-react";

const starterTasks = [
  { id: 1, text: "Plan the week and set priorities", category: "Personal", priority: "High", completed: true, dueDate: "" },
  { id: 2, text: "Complete React component practice", category: "Study", priority: "High", completed: false, dueDate: "" },
  { id: 3, text: "Review project documentation", category: "Work", priority: "Medium", completed: false, dueDate: "" },
  { id: 4, text: "Organize notes and assignments", category: "Study", priority: "Low", completed: false, dueDate: "" }
];

const readTasks = () => {
  try {
    const saved = localStorage.getItem("taskbuddy-tasks");
    return saved ? JSON.parse(saved) : starterTasks;
  } catch {
    return starterTasks;
  }
};

function App() {
  const [tasks, setTasks] = useState(readTasks);
  const [filter, setFilter] = useState("All");
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [form, setForm] = useState({ text: "", category: "Personal", priority: "Medium", dueDate: "" });

  useEffect(() => {
    localStorage.setItem("taskbuddy-tasks", JSON.stringify(tasks));
  }, [tasks]);

  const completed = tasks.filter(task => task.completed).length;
  const pending = tasks.length - completed;
  const progress = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;

  const visibleTasks = useMemo(() => tasks.filter(task => {
    const matchesFilter =
      filter === "All" ||
      (filter === "Active" && !task.completed) ||
      (filter === "Completed" && task.completed);
    const matchesCategory = category === "All" || task.category === category;
    const matchesSearch = task.text.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesCategory && matchesSearch;
  }), [tasks, filter, category, search]);

  function openAdd() {
    setEditingId(null);
    setForm({ text: "", category: "Personal", priority: "Medium", dueDate: "" });
    setModalOpen(true);
  }

  function openEdit(task) {
    setEditingId(task.id);
    setForm({ text: task.text, category: task.category, priority: task.priority, dueDate: task.dueDate || "" });
    setModalOpen(true);
  }

  function saveTask(event) {
    event.preventDefault();
    const cleanText = form.text.trim();
    if (!cleanText) return;
    if (editingId !== null) {
      setTasks(current => current.map(task => task.id === editingId ? { ...task, ...form, text: cleanText } : task));
    } else {
      setTasks(current => [{ id: Date.now(), ...form, text: cleanText, completed: false }, ...current]);
    }
    setModalOpen(false);
  }

  function toggleTask(id) {
    setTasks(current => current.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
  }

  function deleteTask(id) {
    setTasks(current => current.filter(task => task.id !== id));
  }

  const categories = ["All", "Personal", "Study", "Work", "Health", "Other"];

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileMenu ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon"><CheckCircle2 size={23} /></div>
          <span>Task<span className="brand-accent">Buddy</span></span>
          <button className="mobile-close" onClick={() => setMobileMenu(false)} aria-label="Close menu"><X size={19}/></button>
        </div>

        <div className="side-label">WORKSPACE</div>
        <nav className="nav-list">
          <button className="nav-item active" onClick={() => { setFilter("All"); setMobileMenu(false); }}>
            <LayoutDashboard size={19}/> Dashboard
          </button>
          <button className={`nav-item ${filter === "Active" ? "selected" : ""}`} onClick={() => { setFilter("Active"); setMobileMenu(false); }}>
            <ListTodo size={19}/> My Tasks <span className="nav-count">{pending}</span>
          </button>
          <button className={`nav-item ${filter === "Completed" ? "selected" : ""}`} onClick={() => { setFilter("Completed"); setMobileMenu(false); }}>
            <CheckCircle2 size={19}/> Completed
          </button>
        </nav>

        <div className="side-label category-label">CATEGORIES</div>
        <nav className="nav-list">
          {categories.slice(1).map((item, index) => (
            <button key={item} className={`nav-item category-item ${category === item ? "selected" : ""}`} onClick={() => { setCategory(category === item ? "All" : item); setMobileMenu(false); }}>
              <span className={`category-dot dot-${index}`}></span>{item}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="tip-card">
            <div className="tip-icon"><Sparkles size={17}/></div>
            <strong>Small steps, big wins.</strong>
            <p>Stay consistent and make progress every day.</p>
          </div>
          <div className="profile">
            <div className="avatar">TB</div>
            <div><strong>My Workspace</strong><span>Personal account</span></div>
          </div>
        </div>
      </aside>

      {mobileMenu && <button className="mobile-overlay" onClick={() => setMobileMenu(false)} aria-label="Close navigation" />}

      <main className="main-content">
        <header className="topbar">
          <button className="menu-button" onClick={() => setMobileMenu(true)} aria-label="Open menu"><Menu size={21}/></button>
          <div className="breadcrumb">Workspace <span>/</span> <strong>Dashboard</strong></div>
          <div className="topbar-right"><span className="today-label"><CalendarDays size={16}/> {new Date().toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}</span><div className="top-avatar">TB</div></div>
        </header>

        <section className="page-content">
          <div className="welcome-row">
            <div>
              <div className="eyebrow"><Sparkles size={14}/> YOUR PRODUCTIVITY SPACE</div>
              <h1>Good day! <span>Let's get things done.</span></h1>
              <p className="subtitle">Organize your tasks, focus on what matters, and make today count.</p>
            </div>
            <button className="primary-button" onClick={openAdd}><Plus size={18}/> Add New Task</button>
          </div>

          <section className="stats-grid">
            <StatCard icon={<ClipboardList size={20}/>} label="Total Tasks" value={tasks.length} note="All your tasks" tone="purple"/>
            <StatCard icon={<Clock3 size={20}/>} label="Pending" value={pending} note="Still to be done" tone="orange"/>
            <StatCard icon={<CheckCircle2 size={20}/>} label="Completed" value={completed} note="Great progress!" tone="green"/>
            <StatCard icon={<Target size={20}/>} label="Progress" value={`${progress}%`} note="Keep it going" tone="blue"/>
          </section>

          <section className="progress-panel">
            <div className="progress-heading">
              <div className="progress-title"><div className="progress-icon"><Activity size={18}/></div><div><h2>Your progress</h2><p>A little progress each day adds up.</p></div></div>
              <strong>{progress}% <span>completed</span></strong>
            </div>
            <div className="progress-track"><div className="progress-fill" style={{ width: `${progress}%` }} /></div>
            <div className="progress-foot"><span>{completed} of {tasks.length} tasks completed</span><span>{pending} remaining</span></div>
          </section>

          <section className="tasks-panel">
            <div className="tasks-heading">
              <div><h2>My Tasks</h2><p>Keep track of everything you need to do.</p></div>
              <div className="task-total"><span className="live-dot"></span>{visibleTasks.length} tasks</div>
            </div>

            <div className="toolbar">
              <div className="filter-tabs">
                {["All", "Active", "Completed"].map(item => (
                  <button key={item} className={filter === item ? "tab active-tab" : "tab"} onClick={() => setFilter(item)}>{item}</button>
                ))}
              </div>
              <div className="search-box"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search tasks..." /></div>
            </div>

            <div className="category-filter">
              <Tag size={15}/>
              {categories.map(item => <button key={item} className={category === item ? "chip chip-active" : "chip"} onClick={() => setCategory(item)}>{item}</button>)}
            </div>

            <div className="task-list">
              {visibleTasks.length ? visibleTasks.map(task => (
                <article className={`task-row ${task.completed ? "task-done" : ""}`} key={task.id}>
                  <button className={`check-button ${task.completed ? "checked" : ""}`} onClick={() => toggleTask(task.id)} aria-label={task.completed ? "Mark as active" : "Mark as completed"}>
                    {task.completed ? <Check size={16}/> : <Circle size={20}/>}
                  </button>
                  <div className="task-main">
                    <div className="task-name">{task.text}</div>
                    <div className="task-meta">
                      <span className={`priority priority-${task.priority.toLowerCase()}`}><Flag size={12}/>{task.priority}</span>
                      <span className="task-category">{task.category}</span>
                      {task.dueDate && <span className="due-date"><CalendarDays size={12}/>{task.dueDate}</span>}
                    </div>
                  </div>
                  <div className="task-actions">
                    <button className="icon-button edit-button" onClick={() => openEdit(task)} title="Edit task" aria-label="Edit task"><Pencil size={16}/></button>
                    <button className="icon-button delete-button" onClick={() => deleteTask(task.id)} title="Delete task" aria-label="Delete task"><Trash2 size={16}/></button>
                  </div>
                </article>
              )) : (
                <div className="empty-state"><div className="empty-icon"><ListTodo size={25}/></div><h3>No tasks found</h3><p>Try changing your filters or add a new task.</p><button className="secondary-button" onClick={openAdd}><Plus size={16}/> Create a task</button></div>
              )}
            </div>
            <div className="list-footer"><span>Showing {visibleTasks.length} of {tasks.length} tasks</span><span><span className="footer-dot"></span> Saved automatically</span></div>
          </section>
          <footer className="footer">Made to help you focus. <span>TaskBuddy © {new Date().getFullYear()}</span></footer>
        </section>
      </main>

      {modalOpen && (
        <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setModalOpen(false); }}>
          <form className="task-modal" onSubmit={saveTask}>
            <div className="modal-header"><div><div className="modal-kicker">{editingId !== null ? "UPDATE TASK" : "NEW TASK"}</div><h2>{editingId !== null ? "Edit your task" : "Create a task"}</h2><p>Give your next task a clear goal.</p></div><button type="button" className="modal-close" onClick={() => setModalOpen(false)} aria-label="Close"><X size={20}/></button></div>
            <label className="field-label">Task name</label>
            <input className="form-input" autoFocus value={form.text} onChange={e => setForm({ ...form, text: e.target.value })} placeholder="What do you need to do?" maxLength={120} required />
            <div className="form-grid">
              <div><label className="field-label">Category</label><select className="form-input" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>{categories.slice(1).map(item => <option key={item}>{item}</option>)}</select></div>
              <div><label className="field-label">Priority</label><select className="form-input" value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })}><option>Low</option><option>Medium</option><option>High</option></select></div>
            </div>
            <label className="field-label">Due date <span className="optional">(optional)</span></label>
            <input className="form-input" type="date" value={form.dueDate} onChange={e => setForm({ ...form, dueDate: e.target.value })}/>
            <div className="modal-actions"><button type="button" className="cancel-button" onClick={() => setModalOpen(false)}>Cancel</button><button className="primary-button" type="submit"><Check size={17}/>{editingId !== null ? "Save Changes" : "Add Task"}</button></div>
          </form>
        </div>
      )}
    </div>
  );
}

function StatCard({ icon, label, value, note, tone }) {
  return <div className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><div className="stat-copy"><span>{label}</span><strong>{value}</strong><small>{note}</small></div></div>;
}

export default App;
