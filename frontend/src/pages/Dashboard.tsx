import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FiAlertCircle, FiCalendar, FiCheckCircle, FiClock, FiEdit2, FiPlus, FiSearch, FiTarget, FiTrash2, FiX } from 'react-icons/fi';
import { getErrorMessage } from '../lib/axios';
import { getTodayDateOnly, isEndTimeValid } from '../lib/taskUtils';
import { taskService } from '../services/api';
import { CreateTaskInput, Task, TaskPriority, TaskStatus, UpdateTaskInput } from '../types';
import Button from '../components/Button';
import GlassPanel from '../components/GlassPanel';

// Eshte duke u bere nje ndryshim i ri dhe i madh ne kete projekt

interface TaskFormState extends CreateTaskInput {
  status: TaskStatus;
  emoji: string;
}

const today = getTodayDateOnly();

const emptyTask: TaskFormState = {
  title: '',
  description: '',
  priority: 'medium',
  category: 'meeting',
  dueDate: today,
  colorLabel: '#ff7a1a',
  startTime: '09:00',
  endTime: '10:00',
  status: 'pending',
  emoji: '✨',
};
const statusLabels: Record<TaskStatus, string> = {
  pending: 'Pending',
  in_progress: 'In progress',
  completed: 'Completed',
  cancelled: 'Cancelled',
};
const priorityLabels: Record<TaskPriority, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
};
const categoryOptions = ['meeting', 'study', 'focus', 'creative', 'personal'];
const emojiOptions = ['✨', '🎯', '📚', '💼', '⚡', '🧠'];
const formatDisplayDate = (value: string | null | undefined): string => {
  if (!value) return 'No date';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'No date';
  return new Intl.DateTimeFormat('en', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
};
const Dashboard: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<TaskStatus | 'all'>('all');
  const [sortBy, setSortBy] = useState<'dueDate' | 'priority'>('dueDate');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [draftTask, setDraftTask] = useState<TaskFormState>(emptyTask);
  const [editingTaskId, setEditingTaskId] = useState<number | null>(null);
  const [editTask, setEditTask] = useState<TaskFormState>(emptyTask);
  const [timeError, setTimeError] = useState('');
  const fetchTasks = async (): Promise<void> => {
    try {
      setLoading(true);
      setError('');
      const data = await taskService.getTasks();
      setTasks(data);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load tasks.'));
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    void fetchTasks();
  }, []);
  const filteredTasks = useMemo(() => {
    const priorityOrder: Record<TaskPriority, number> = {
      high: 0,
      medium: 1,
      low: 2,
    };
    const term = searchTerm.trim().toLowerCase();
    return [...tasks]
      .filter((task) => task.dueDate !== today)
      .filter((task) => {
        const matchesStatus = filterStatus === 'all' || task.status === filterStatus;
        const matchesSearch =
          term.length === 0 ||
          task.title.toLowerCase().includes(term) ||
          (task.description && task.description.toLowerCase().includes(term)) ||
          task.category.toLowerCase().includes(term);

        return matchesStatus && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'priority') {
          return priorityOrder[a.priority] - priorityOrder[b.priority];
        }
        return new Date(a.dueDate || '9999-12-31').getTime() - new Date(b.dueDate || '9999-12-31').getTime();
      });
  }, [filterStatus, searchTerm, sortBy, tasks]);

  const todayTasks = useMemo(() => tasks
    .filter((task) => task.dueDate === today)
    .sort((a, b) => (a.startTime || '99:99').localeCompare(b.startTime || '99:99') || a.title.localeCompare(b.title)), [tasks]);

  const stats = useMemo(() => {
    const completed = tasks.filter((task) => task.status === 'completed').length;
    const inProgress = tasks.filter((task) => task.status === 'in_progress').length;
    const pending = tasks.filter((task) => task.status === 'pending').length;
    const overdue = tasks.filter((task) => task.status !== 'completed' && task.dueDate && task.dueDate < today).length;

    return { completed, inProgress, pending, overdue };
  }, [tasks]);
  const completionPercentage = tasks.length ? Math.round((stats.completed / tasks.length) * 100) : 0;
  const todayCompleted = todayTasks.filter((task) => task.status === 'completed').length;
  const todayCompletion = todayTasks.length ? Math.round((todayCompleted / todayTasks.length) * 100) : 0;

  const resetDraft = (): void => {
    setDraftTask(emptyTask);
    setShowCreateForm(false);
    setTimeError('');
  };

  const handleDraftChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>): void => {
    const { name, value } = event.target;
    if (name === 'endTime' && draftTask.startTime) {
      setTimeError(isEndTimeValid(draftTask.startTime, value) ? '' : 'End time must be after start time');
    } else if (name === 'startTime' && draftTask.endTime) {
      setTimeError(isEndTimeValid(value, draftTask.endTime) ? '' : 'End time must be after start time');
    }
    setDraftTask((prev) => ({ ...prev, [name]: value }));
  };

  const handleEditChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>): void => {
    const { name, value } = event.target;
    if (name === 'endTime' && editTask.startTime) {
      setTimeError(isEndTimeValid(editTask.startTime, value) ? '' : 'End time must be after start time');
    } else if (name === 'startTime' && editTask.endTime) {
      setTimeError(isEndTimeValid(value, editTask.endTime) ? '' : 'End time must be after start time');
    }
    setEditTask((prev) => ({ ...prev, [name]: value }));
  };

  const startEditingTask = (task: Task): void => {
    setError('');
    setTimeError('');
    setShowCreateForm(false);
    setEditingTaskId(task.id);
    setEditTask({
      title: task.title.replace(/^\p{Emoji}\s*/u, ''),
      description: task.description,
      priority: task.priority,
      category: task.category,
      dueDate: task.dueDate || today,
      status: task.status,
      colorLabel: task.colorLabel || '#ff7a1a',
      startTime: task.startTime || '09:00',
      endTime: task.endTime || '10:00',
      emoji: task.title.match(/^\p{Emoji}/u)?.[0] || '✨',
    });
  };

  const cancelEditingTask = (): void => {
    setEditingTaskId(null);
    setEditTask(emptyTask);
    setTimeError('');
  };

  const handleCreateTask = async (event: React.FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    try {
      setSaving(true);
      const payload: CreateTaskInput = {
        title: `${draftTask.emoji} ${draftTask.title.trim()}`,
        description: (draftTask.description ?? '').trim(),
        priority: draftTask.priority,
        category: draftTask.category,
        dueDate: draftTask.dueDate,
        startTime: draftTask.startTime,
        endTime: draftTask.endTime,
        colorLabel: draftTask.colorLabel,
      };
      const created = await taskService.createTask(payload);
      setTasks((prev) => [created, ...prev]);
      setDraftTask(emptyTask);
      setShowCreateForm(false);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to create task.'));
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateTask = async (event: React.FormEvent<HTMLFormElement>, task: Task): Promise<void> => {
    event.preventDefault();
    try {
      setSaving(true);
      const payload: UpdateTaskInput = {
        title: `${editTask.emoji} ${editTask.title.trim()}`,
        description: (editTask.description ?? '').trim(),
        priority: editTask.priority,
        category: editTask.category,
        dueDate: editTask.dueDate,
        startTime: editTask.startTime,
        endTime: editTask.endTime,
        status: editTask.status,
        colorLabel: editTask.colorLabel,
      };
      const updated = await taskService.updateTask(task.id, payload);
      setTasks((prev) => prev.map((current) => (current.id === task.id ? updated : current)));
      cancelEditingTask();
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to update task.'));
    } finally {
      setSaving(false);
    }
  };

  const handleCompleteTask = async (id: number): Promise<void> => {
    try {
      const updated = await taskService.markTaskComplete(id);
      setTasks((prev) => prev.map((task) => (task.id === id ? updated : task)));
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to complete task.'));
    }
  };

  const handleStatusChange = async (id: number, status: TaskStatus): Promise<void> => {
    try {
      setError('');
      const updated = await taskService.updateTask(id, { status });
      setTasks((prev) => prev.map((task) => (task.id === id ? updated : task)));
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to update task status.'));
    }
  };

  const handleDeleteTask = async (id: number): Promise<void> => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await taskService.deleteTask(id);
      setTasks((prev) => prev.filter((task) => task.id !== id));
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to delete task.'));
    }
  };

  const renderTaskCard = (task: Task, variant: 'today' | 'board', step = 0): React.ReactNode => (
    <motion.article
      key={task.id}
      whileHover={{ y: -3 }}
      className={`dashboard-task-card dashboard-task-card--${variant} dashboard-task-card--${task.status}`}
      style={variant === 'today' ? { '--day-step': step } as React.CSSProperties : undefined}
    >
      {editingTaskId === task.id ? (
        <form onSubmit={(event) => void handleUpdateTask(event, task)} className="dashboard-edit-form space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="md:col-span-2 block">
              <span className="mb-2 block text-sm font-medium text-slate-300">Title</span>
              <input name="title" value={editTask.title} onChange={handleEditChange} className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 px-4 text-white outline-none" />
            </label>
            <label className="md:col-span-2 block">
              <span className="mb-2 block text-sm font-medium text-slate-300">Description</span>
              <textarea name="description" value={editTask.description} onChange={handleEditChange} className="min-h-24 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-300">Status</span>
              <select name="status" value={editTask.status} onChange={handleEditChange} className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 px-3 text-white outline-none">
                {Object.entries(statusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-300">Priority</span>
              <select name="priority" value={editTask.priority} onChange={handleEditChange} className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 px-3 text-white outline-none">
                <option value="high">High</option><option value="medium">Medium</option><option value="low">Low</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-300">Emoji</span>
              <select name="emoji" value={editTask.emoji} onChange={handleEditChange} className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 px-3 text-white outline-none">
                {emojiOptions.map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-300">Due date</span>
              <input type="date" name="dueDate" value={editTask.dueDate} onChange={handleEditChange} className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 px-3 text-white outline-none" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-300">Start time</span>
              <input type="time" name="startTime" value={editTask.startTime || ''} onChange={handleEditChange} className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 px-3 text-white outline-none" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-300">End time</span>
              <input type="time" name="endTime" value={editTask.endTime || ''} onChange={handleEditChange} className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 px-3 text-white outline-none" />
            </label>
          </div>
          {timeError && <p className="text-sm text-rose-200">{timeError}</p>}
          <div className="flex flex-wrap justify-end gap-2">
            <Button type="button" variant="secondary" className="dashboard-button dashboard-button--secondary" onClick={cancelEditingTask}>Cancel</Button>
            <Button type="submit" className="dashboard-button dashboard-button--primary" loading={saving}>Save changes</Button>
          </div>
        </form>
      ) : (
        <>
          <div className="dashboard-task-card-topline">
            {variant === 'today' && <span className="dashboard-day-step">Step {String(step + 1).padStart(2, '0')}</span>}
            <span className="dashboard-task-time"><FiClock />{task.startTime || '--:--'} – {task.endTime || '--:--'}</span>
            <span className={`dashboard-priority dashboard-priority--${task.priority}`}>{priorityLabels[task.priority]}</span>
          </div>
          <div className="dashboard-task-copy">
            <h3><span aria-hidden="true">{task.title.match(/^\p{Emoji}/u)?.[0] || '✨'}</span>{task.title.replace(/^\p{Emoji}\s*/u, '')}</h3>
            <p>{task.description || 'No description provided.'}</p>
          </div>
          <div className="dashboard-task-meta">
            <span className="dashboard-task-category">{task.category}</span>
            <span className="dashboard-task-date"><FiCalendar />{formatDisplayDate(task.dueDate)}</span>
            <label className="dashboard-status-control">
              <span className="sr-only">Change status for {task.title}</span>
              <select value={task.status} onChange={(event) => void handleStatusChange(task.id, event.target.value as TaskStatus)}>
                {Object.entries(statusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
            </label>
          </div>
          <div className="dashboard-task-actions">
            <Button type="button" variant="secondary" className="dashboard-button dashboard-button--secondary" onClick={() => startEditingTask(task)}><FiEdit2 />Edit</Button>
            {task.status !== 'completed' && <Button type="button" variant="outline" className="dashboard-button dashboard-button--outline" onClick={() => void handleCompleteTask(task.id)}><FiCheckCircle />Complete</Button>}
            <Button type="button" variant="danger" className="dashboard-button dashboard-button--danger" onClick={() => void handleDeleteTask(task.id)}><FiTrash2 />Delete</Button>
          </div>
        </>
      )}
    </motion.article>
  );

  return (
    <div className="dashboard-page relative min-h-screen overflow-hidden px-4 py-6 sm:px-6 lg:px-8">
      <div className="dashboard-content relative z-10 mx-auto max-w-7xl">
        <header className="dashboard-hero mb-3 flex flex-col gap-2 rounded-[2rem] border border-white/10 bg-black/20 px-3 py-3 backdrop-blur-2xl lg:flex-row lg:items-end lg:justify-between">
          <div className="dashboard-hero-copy">
            <p className="dashboard-eyebrow text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300/70">G.G STRATEGY · WORKSPACE</p>
            <h1>Dashboard</h1>
            <p>Plan your day and keep every task moving forward.</p>
          </div>
          <div className="dashboard-hero-actions">
            <Button type="button" className="dashboard-button dashboard-button--primary dashboard-hero-button" aria-expanded={showCreateForm} onClick={() => setShowCreateForm((value) => !value)}>
              <span className="dashboard-hero-button-icon">{showCreateForm ? <FiX /> : <FiPlus />}</span>
              <span>{showCreateForm ? 'Close panel' : 'New task'}</span>
            </Button>
          </div>
        </header>

        <section className="dashboard-overview mb-6" aria-label="Task progress overview">
          <article className="dashboard-momentum-card">
            <div className="dashboard-momentum-heading">
              <span className="dashboard-momentum-icon"><FiTarget /></span>
              <div><p>YOUR MOMENTUM</p><h2>A plan in motion</h2></div>
            </div>
            <div className="dashboard-momentum-main">
              <div>
                <span className="dashboard-momentum-label">Tasks completed</span>
                <p className="dashboard-momentum-count"><strong>{stats.completed}</strong><span>of {tasks.length}</span></p>
                <p className="dashboard-momentum-caption">{tasks.length === 0 ? 'Add a task and start building momentum.' : `${tasks.length - stats.completed} ${tasks.length - stats.completed === 1 ? 'step' : 'steps'} left in your plan.`}</p>
              </div>
              <div className="dashboard-progress-ring" role="img" aria-label={`${completionPercentage}% of tasks completed`} style={{ '--progress': `${completionPercentage}%` } as React.CSSProperties}>
                <span>{completionPercentage}<small>%</small></span>
              </div>
            </div>
            <div className="dashboard-progress-track"><span style={{ width: `${completionPercentage}%` }} /></div>
            <div className="dashboard-momentum-footer"><span>Completion</span><strong>{stats.completed} {stats.completed === 1 ? 'task' : 'tasks'} done</strong></div>
          </article>

          <div className="dashboard-quick-stats">
            {[
              { label: 'In focus', detail: 'Currently active', value: stats.inProgress, icon: <FiClock />, tone: 'focus' },
              { label: 'Coming up', detail: 'Ready to get started', value: stats.pending, icon: <FiCalendar />, tone: 'upcoming' },
              { label: 'Past due', detail: 'Worth a quick review', value: stats.overdue, icon: <FiAlertCircle />, tone: 'overdue' },
            ].map((stat) => (
              <article className={`dashboard-quick-stat dashboard-quick-stat--${stat.tone}`} key={stat.label}>
                <div className="dashboard-quick-stat-top"><span>{stat.label}</span><span className="dashboard-quick-stat-icon">{stat.icon}</span></div>
                <strong className="dashboard-quick-stat-value">{stat.value}</strong>
                <span className="dashboard-quick-stat-detail">{stat.detail}</span>
                <span className="dashboard-quick-stat-orb" aria-hidden="true" />
              </article>
            ))}
          </div>
        </section>

        {error && (
          <div className="dashboard-error mb-6 rounded-2xl border border-rose-400/30 bg-rose-500/10 p-4 text-sm text-rose-100">
            {error}
          </div>
        )}

        {showCreateForm && (
          <GlassPanel className="dashboard-panel dashboard-form-panel mb-6 p-6">
            <form onSubmit={handleCreateTask} className="dashboard-form grid gap-4 lg:grid-cols-2">
              <div className="lg:col-span-2 flex items-center justify-between">
                <div>
                  <p className="text-lg font-semibold text-white">Create a new mission</p>
                  <p className="text-sm text-slate-400">Capture the plan, schedule, and context in one place.</p>
                </div>
              </div>
              <label className="block lg:col-span-2">
                <span className="mb-2 block text-sm font-medium text-slate-300">Title</span>
                <input name="title" value={draftTask.title} onChange={handleDraftChange} className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 px-4 text-white outline-none ring-0 focus:border-cyan-400/40" placeholder="Please enter your title." />
              </label>
              <label className="block lg:col-span-2">
                <span className="mb-2 block text-sm font-medium text-slate-300">Description</span>
                <textarea name="description" value={draftTask.description} onChange={handleDraftChange} className="min-h-24 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-cyan-400/40" placeholder="What is yours description." />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-300">Category</span>
                <select name="category" value={draftTask.category} onChange={handleDraftChange} className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 px-3 text-white outline-none focus:border-cyan-400/40">
                  {categoryOptions.map((option) => <option key={option} value={option}>{option}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-300">Priority</span>
                <select name="priority" value={draftTask.priority} onChange={handleDraftChange} className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 px-3 text-white outline-none focus:border-cyan-400/40">
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-800">Emoji</span>
                <select name="emoji" value={draftTask.emoji} onChange={handleDraftChange} className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 px-3 text-white outline-none focus:border-cyan-400/40">
                  {emojiOptions.map((option) => <option key={option} value={option}>{option}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-800">Due date</span>
                <input type="date" name="dueDate" value={draftTask.dueDate} onChange={handleDraftChange} className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 px-3 text-white outline-none focus:border-cyan-400/40" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-800">Start time</span>
                <input type="time" name="startTime" value={draftTask.startTime || ''} onChange={handleDraftChange} className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 px-3 text-white outline-none focus:border-cyan-400/40" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-800">End time</span>
                <input type="time" name="endTime" value={draftTask.endTime || ''} onChange={handleDraftChange} className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 px-3 text-white outline-none focus:border-cyan-400/40" />
              </label>
              {timeError && <p className="lg:col-span-2 text-sm text-rose-200">{timeError}</p>}
              <div className="lg:col-span-2 flex flex-wrap justify-end gap-3">
                <Button type="button" variant="secondary" className="dashboard-button dashboard-button--secondary" onClick={resetDraft}>Cancel</Button>
                <Button type="submit" className="dashboard-button dashboard-button--primary" loading={saving}>Create task</Button>
              </div>
            </form>
          </GlassPanel>
        )}

        <section className="dashboard-day-section" aria-labelledby="dashboard-day-title">
          <div className="dashboard-day-heading">
            <div className="dashboard-day-heading-copy">
              <span className="dashboard-day-icon"><FiCalendar /></span>
              <div>
                <p className="dashboard-section-eyebrow">TODAY · {formatDisplayDate(today)}</p>
                <h2 id="dashboard-day-title">Today’s task journey</h2>
                <p>Work through each task in schedule order.</p>
              </div>
            </div>
            <div className="dashboard-day-progress" aria-label={`${todayCompleted} of ${todayTasks.length} tasks completed today`}>
              <div><strong>{todayCompleted}<span> / {todayTasks.length}</span></strong><small>completed today</small></div>
              <span className="dashboard-day-progress-ring" style={{ '--progress': `${todayCompletion}%` } as React.CSSProperties}>{todayCompletion}%</span>
            </div>
          </div>
          <div className="dashboard-day-progress-track"><span style={{ width: `${todayCompletion}%` }} /></div>
          {loading ? (
            <div className="dashboard-empty-state">Loading today’s tasks…</div>
          ) : todayTasks.length === 0 ? (
            <div className="dashboard-empty-state dashboard-empty-state--day">
              <span className="dashboard-empty-icon"><FiCheckCircle /></span>
              <div><strong>Your day is clear</strong><p>Create a task scheduled for today and it will appear here in time order.</p></div>
              <Button type="button" className="dashboard-button dashboard-button--primary" onClick={() => setShowCreateForm(true)}><FiPlus />Add today’s task</Button>
            </div>
          ) : (
            <div className="dashboard-day-track">
              {todayTasks.map((task, index) => renderTaskCard(task, 'today', index))}
            </div>
          )}
        </section>

        <GlassPanel className="dashboard-panel dashboard-board-panel">
          <div className="dashboard-board-header">
            <div className="dashboard-board-title">
              <p className="dashboard-section-eyebrow">THE BIGGER PICTURE</p>
              <h2>Other tasks</h2>
              <p>Everything scheduled outside today, grouped by status.</p>
            </div>
            <div className="dashboard-toolbar">
              <label className="dashboard-search">
                <FiSearch className="h-4 w-4" />
                <input value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Search tasks" />
              </label>
              <select aria-label="Filter tasks by status" value={filterStatus} onChange={(event) => setFilterStatus(event.target.value as TaskStatus | 'all')}>
                <option value="all">All statuses</option>
                <option value="pending">To do</option>
                <option value="in_progress">In progress</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
              <select aria-label="Sort tasks" value={sortBy} onChange={(event) => setSortBy(event.target.value as 'dueDate' | 'priority')}>
                <option value="dueDate">Due date</option>
                <option value="priority">Priority</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="dashboard-empty-state">Loading tasks…</div>
          ) : (
            <div className="dashboard-kanban-grid">
              {[
                { status: 'pending' as TaskStatus, title: 'To Do', note: 'Ready when you are', icon: <FiClock /> },
                { status: 'in_progress' as TaskStatus, title: 'In Progress', note: 'Currently underway', icon: <FiTarget /> },
                { status: 'completed' as TaskStatus, title: 'Completed', note: 'Progress you’ve made', icon: <FiCheckCircle /> },
                { status: 'cancelled' as TaskStatus, title: 'Cancelled', note: 'Paused or closed', icon: <FiX /> },
              ].map((column) => {
                const columnTasks = filteredTasks.filter((task) => task.status === column.status);
                return (
                  <section className={`dashboard-lane dashboard-lane--${column.status}`} key={column.status} aria-label={`${column.title}: ${columnTasks.length} tasks`}>
                    <header className="dashboard-lane-header">
                      <span className="dashboard-lane-icon">{column.icon}</span>
                      <div><h3>{column.title}</h3><p>{column.note}</p></div>
                      <span className="dashboard-lane-count">{columnTasks.length}</span>
                    </header>
                    <div className="dashboard-lane-cards">
                      {columnTasks.length === 0 ? (
                        <div className="dashboard-lane-empty">No tasks here yet</div>
                      ) : columnTasks.map((task) => renderTaskCard(task, 'board'))}
                    </div>
                  </section>
                );
              })}
              {filteredTasks.length === 0 && <p className="dashboard-board-empty">No other tasks match this view. Try changing the filters or create a task for another date.</p>}
            </div>
          )}
        </GlassPanel>
      </div>
    </div>
  );
};

export default Dashboard;