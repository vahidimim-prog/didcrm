import { createContext, useContext, useState, ReactNode } from 'react';
import { useLocation } from "wouter";

// --- Types ---

export type Role = 'admin' | 'employee';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  position: string;
  avatar?: string;
  password?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  status: 'active' | 'completed' | 'on_hold';
  startDate: string;
  endDate: string;
}

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description: string;
  status: 'todo' | 'in_progress' | 'review' | 'done';
  assigneeId: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  deadline: string;
  dependencyIds: string[];
  completionNote?: string;
  completionLink?: string;
}

export interface FinancialRecord {
  id: string;
  type: 'salary' | 'cost' | 'income';
  amount: number;
  date: string;
  description: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: string;
  email?: string;
  sentVia?: 'in_app' | 'email' | 'sms';
}

// --- Mock Data ---

const MOCK_USERS: User[] = [
  {
    id: 'u1',
    name: 'مدیر سیستم',
    email: 'admin@did.studio',
    role: 'admin',
    position: 'مدیر',
    password: 'admin'
  },
  {
    id: 'u2',
    name: 'سارا طراح',
    email: 'sarah@did.studio',
    role: 'employee',
    position: 'طراح رابط کاربری',
    password: 'user',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100'
  },
  {
    id: 'u3',
    name: 'علی توسعه‌دهنده',
    email: 'ali@did.studio',
    role: 'employee',
    position: 'توسعه‌دهنده فرانت‌اند',
    password: 'user',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100'
  },
  {
    id: 'u4',
    name: 'فاطمه تدوین‌کننده',
    email: 'fateme@did.studio',
    role: 'employee',
    position: 'تدوین‌کننده ویدیو',
    password: 'user',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100'
  }
];

const MOCK_PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'تغییر هویت برند ۱۴۰۳',
    description: 'بازطراحی کامل هویت شرکتی و بروزرسانی رنگ‌ها و تایپوگرافی',
    status: 'active',
    startDate: '1403-10-01',
    endDate: '1403-12-01'
  },
  {
    id: 'p2',
    title: 'راه‌اندازی اپلیکیشن موبایلی',
    description: 'کمپین بازاریابی برای راه‌اندازی نسخه جدید',
    status: 'active',
    startDate: '1403-11-15',
    endDate: '1404-01-30'
  },
  {
    id: 'p3',
    title: 'طراحی وب‌سایت جدید',
    description: 'ساخت وب‌سایت جدید با تکنولوژی‌های روز',
    status: 'active',
    startDate: '1403-11-01',
    endDate: '1404-02-01'
  }
];

const MOCK_TASKS: Task[] = [
  {
    id: 't1',
    projectId: 'p1',
    title: 'طراحی اولیه لوگو',
    description: '۳ جهت مختلف برای لوگوی جدید',
    status: 'done',
    assigneeId: 'u2',
    priority: 'high',
    deadline: '1403-10-10',
    dependencyIds: [],
    completionNote: 'بارگذاری در درایو',
    completionLink: 'http://drive.google.com'
  },
  {
    id: 't2',
    projectId: 'p1',
    title: 'بردار‌سازی لوگوی انتخاب‌شده',
    description: 'نهایی‌سازی در Illustrator',
    status: 'in_progress',
    assigneeId: 'u2',
    priority: 'urgent',
    deadline: '1403-10-15',
    dependencyIds: ['t1']
  },
  {
    id: 't3',
    projectId: 'p2',
    title: 'توسعه صفحه فرود',
    description: 'پیاده‌سازی براساس Figma',
    status: 'todo',
    assigneeId: 'u3',
    priority: 'medium',
    deadline: '1403-11-20',
    dependencyIds: []
  },
  {
    id: 't4',
    projectId: 'p2',
    title: 'تدوین ویدیوی معرفی',
    description: 'ویدیوی تبلیغی برای محصول جدید',
    status: 'in_progress',
    assigneeId: 'u4',
    priority: 'high',
    deadline: '1403-11-25',
    dependencyIds: []
  },
  {
    id: 't5',
    projectId: 'p3',
    title: 'ساختار وب‌سایت',
    description: 'طراحی ساختار و ناوبری',
    status: 'todo',
    assigneeId: 'u3',
    priority: 'high',
    deadline: '1403-11-30',
    dependencyIds: []
  },
  {
    id: 't6',
    projectId: 'p3',
    title: 'طراحی UI',
    description: 'طراحی تمام صفحات رابط',
    status: 'todo',
    assigneeId: 'u2',
    priority: 'high',
    deadline: '1403-12-10',
    dependencyIds: ['t5']
  }
];

const MOCK_FINANCE: FinancialRecord[] = [
  { id: 'f1', type: 'salary', amount: 2500000, date: '1403-10-25', description: 'دستمزد ماه مهر' },
  { id: 'f2', type: 'cost', amount: 150000, date: '1403-10-10', description: 'لایسنس‌های نرم‌افزار' },
  { id: 'f3', type: 'income', amount: 15000000, date: '1403-10-05', description: 'دریافت پرداختی - بخش اول' },
  { id: 'f4', type: 'salary', amount: 1800000, date: '1403-11-25', description: 'دستمزد ماه آبان' },
  { id: 'f5', type: 'cost', amount: 500000, date: '1403-11-15', description: 'خدمات ابری' },
  { id: 'f6', type: 'income', amount: 12000000, date: '1403-11-01', description: 'دریافت پرداختی - بخش دوم' },
];

const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: 'notif-1',
    title: 'وظیفه جدید',
    message: 'وظیفه "بردار‌سازی لوگو" به شما واگذار شد',
    type: 'info',
    read: false,
    createdAt: new Date(Date.now() - 5 * 60000).toISOString(),
    sentVia: 'in_app'
  },
  {
    id: 'notif-2',
    title: 'سررسید نزدیک',
    message: 'سررسید وظیفه "توسعه صفحه فرود" 2 روز دیگر است',
    type: 'warning',
    read: false,
    createdAt: new Date(Date.now() - 15 * 60000).toISOString(),
    sentVia: 'in_app'
  },
  {
    id: 'notif-3',
    title: 'پروژه بروزرسانی شد',
    message: 'پروژه "تغییر هویت برند" به‌روزرسانی شد',
    type: 'success',
    read: true,
    createdAt: new Date(Date.now() - 2 * 3600000).toISOString(),
    sentVia: 'in_app'
  }
];

// --- Context ---

interface StoreContextType {
  user: User | null;
  users: User[];
  projects: Project[];
  tasks: Task[];
  financials: FinancialRecord[];
  notifications: Notification[];
  login: (email: string, pass: string) => boolean;
  logout: () => void;
  addTask: (task: Task) => void;
  updateTask: (task: Task) => void;
  deleteTask: (id: string) => void;
  addProject: (project: Project) => void;
  updateProject: (project: Project) => void;
  deleteProject: (id: string) => void;
  addUser: (user: User) => void;
  updateUser: (user: User) => void;
  deleteUser: (id: string) => void;
  addFinancial: (record: FinancialRecord) => void;
  deleteFinancial: (id: string) => void;
  addNotification: (notification: Omit<Notification, 'id' | 'createdAt'>) => void;
  markNotificationAsRead: (id: string) => void;
  sendEmailNotification: (email: string, subject: string, message: string) => void;
  sendSMSNotification: (phone: string, message: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);
  const [financials, setFinancials] = useState<FinancialRecord[]>(MOCK_FINANCE);
  const [notifications, setNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS);
  const [, setLocation] = useLocation();

  const login = (email: string, pass: string) => {
    const found = users.find(u => u.email === email && u.password === pass);
    if (found) {
      setUser(found);
      if (found.role === 'admin') setLocation('/admin');
      else setLocation('/employee');
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    setLocation('/login');
  };

  const addTask = (task: Task) => setTasks([...tasks, task]);
  const updateTask = (updated: Task) => setTasks(tasks.map(t => t.id === updated.id ? updated : t));
  const deleteTask = (id: string) => setTasks(tasks.filter(t => t.id !== id));
  
  const addProject = (project: Project) => setProjects([...projects, project]);
  const updateProject = (updated: Project) => setProjects(projects.map(p => p.id === updated.id ? updated : p));
  const deleteProject = (id: string) => setProjects(projects.filter(p => p.id !== id));
  
  const addUser = (newUser: User) => setUsers([...users, newUser]);
  const updateUser = (updated: User) => setUsers(users.map(u => u.id === updated.id ? updated : u));
  const deleteUser = (id: string) => setUsers(users.filter(u => u.id !== id));
  
  const addFinancial = (record: FinancialRecord) => setFinancials([...financials, record]);
  const deleteFinancial = (id: string) => setFinancials(financials.filter(f => f.id !== id));

  const addNotification = (notification: Omit<Notification, 'id' | 'createdAt'>) => {
    const newNotif: Notification = {
      ...notification,
      id: 'notif-' + Date.now(),
      createdAt: new Date().toISOString(),
      sentVia: notification.sentVia || 'in_app'
    };
    setNotifications([newNotif, ...notifications]);
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const sendEmailNotification = (email: string, subject: string, message: string) => {
    addNotification({
      title: subject,
      message: `ایمیل ارسال‌شده به: ${email}\n\n${message}`,
      type: 'success',
      read: false,
      email,
      sentVia: 'email'
    });
  };

  const sendSMSNotification = (phone: string, message: string) => {
    addNotification({
      title: 'پیامک ارسال شد',
      message: `پیامک به ${phone} ارسال شد:\n\n${message}`,
      type: 'success',
      read: false,
      sentVia: 'sms'
    });
  };

  return (
    <StoreContext.Provider value={{ 
      user, users, projects, tasks, financials, notifications,
      login, logout, addTask, updateTask, deleteTask, addProject, updateProject, deleteProject,
      addUser, updateUser, deleteUser, addFinancial, deleteFinancial,
      addNotification, markNotificationAsRead, sendEmailNotification, sendSMSNotification
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used within StoreProvider");
  return context;
}
