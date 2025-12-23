import { useState } from 'react';
import { useStore } from "@/lib/store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, AlertCircle, ListTodo } from "lucide-react";
import { format } from "date-fns-jalali";
import { TaskModal } from "@/components/tasks/TaskModal";

export default function EmployeeDashboard() {
  const { user, tasks, projects } = useStore();
  const [selectedTask, setSelectedTask] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const myTasks = tasks.filter(t => t.assigneeId === user?.id);
  const pendingTasks = myTasks.filter(t => t.status !== 'done');
  const completedTasks = myTasks.filter(t => t.status === 'done');
  const urgentTasks = myTasks.filter(t => t.priority === 'urgent' && t.status !== 'done');

  const getPriorityColor = (p: string) => {
    switch(p) {
      case 'urgent': return 'bg-rose-500/10 text-rose-500 border-rose-500/20';
      case 'high': return 'bg-orange-500/10 text-orange-500 border-orange-500/20';
      case 'medium': return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
      default: return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
    }
  };

  const getPriorityLabel = (p: string) => {
    switch(p) {
      case 'urgent': return 'فوری';
      case 'high': return 'بالا';
      case 'medium': return 'متوسط';
      case 'low': return 'پایین';
      default: return p;
    }
  };

  const getStatusLabel = (s: string) => {
    switch(s) {
      case 'todo': return 'انتظار';
      case 'in_progress': return 'در حال انجام';
      case 'review': return 'بررسی';
      case 'done': return 'تکمیل‌شده';
      default: return s;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">سلام، {user?.name}! 👋</h1>
        <p className="text-slate-400 mt-1">برنامه‌ی کاری شما برای امروز</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {/* Pending Tasks */}
        <Card className="glass-panel border-white/5 bg-card/50 hover:bg-card/70 transition-all">
          <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-3">
            <div>
              <p className="text-xs text-slate-400 mb-1">در انتظار</p>
              <div className="text-2xl font-bold text-white">{pendingTasks.length}</div>
            </div>
            <div className="p-2 rounded-lg bg-primary/20 text-primary">
              <ListTodo className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <p className="text-xs text-slate-400">نیاز به توجه</p>
          </CardContent>
        </Card>

        {/* In Progress */}
        <Card className="glass-panel border-white/5 bg-card/50 hover:bg-card/70 transition-all">
          <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-3">
            <div>
              <p className="text-xs text-slate-400 mb-1">در حال اجرا</p>
              <div className="text-2xl font-bold text-white">{myTasks.filter(t => t.status === 'in_progress').length}</div>
            </div>
            <div className="p-2 rounded-lg bg-blue-500/20 text-blue-400">
              <Clock className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <p className="text-xs text-slate-400">جاری</p>
          </CardContent>
        </Card>

        {/* Completed */}
        <Card className="glass-panel border-white/5 bg-card/50 hover:bg-card/70 transition-all">
          <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-3">
            <div>
              <p className="text-xs text-slate-400 mb-1">تکمیل شده</p>
              <div className="text-2xl font-bold text-white">{completedTasks.length}</div>
            </div>
            <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
              <CheckCircle2 className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <p className="text-xs text-slate-400">انجام شده</p>
          </CardContent>
        </Card>

        {/* Urgent */}
        <Card className="glass-panel border-white/5 bg-card/50 hover:bg-card/70 transition-all">
          <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-3">
            <div>
              <p className="text-xs text-slate-400 mb-1">فوری</p>
              <div className="text-2xl font-bold text-rose-500">{urgentTasks.length}</div>
            </div>
            <div className="p-2 rounded-lg bg-rose-500/20 text-rose-400">
              <AlertCircle className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <p className="text-xs text-slate-400">اولویت بالا</p>
          </CardContent>
        </Card>
      </div>

      {/* Active Tasks */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Urgent Tasks */}
        <Card className="glass-panel border-white/5 bg-card/50">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg text-white flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-rose-400" />
              وظایف فوری
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {urgentTasks.slice(0, 3).map(task => (
                <div 
                  key={task.id}
                  onClick={() => {
                    setSelectedTask(task);
                    setIsModalOpen(true);
                  }}
                  className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 hover:bg-rose-500/20 transition-colors cursor-pointer group"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white group-hover:text-rose-300 transition-colors truncate">{task.title}</p>
                      <p className="text-xs text-slate-400 mt-1">سررسید: {format(new Date(task.deadline), 'd MMM')}</p>
                    </div>
                    <Badge className="bg-rose-500 text-white text-xs flex-shrink-0">فوری</Badge>
                  </div>
                </div>
              ))}
              {urgentTasks.length === 0 && (
                <p className="text-sm text-slate-400 text-center py-6">وظیفه فوری ندارید ✓</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Recent Projects */}
        <Card className="glass-panel border-white/5 bg-card/50">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg text-white flex items-center gap-2">
              <ListTodo className="h-5 w-5 text-blue-400" />
              پروژه‌های من
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {projects.slice(0, 3).map(project => {
                const projectTasks = myTasks.filter(t => t.projectId === project.id);
                const completedProjectTasks = projectTasks.filter(t => t.status === 'done');
                return (
                  <div key={project.id} className="p-3 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 transition-colors group cursor-pointer">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <p className="text-sm font-medium text-white group-hover:text-primary transition-colors truncate">{project.title}</p>
                      <Badge variant="outline" className="text-xs flex-shrink-0 bg-white/5 text-slate-300 border-white/10">
                        {completedProjectTasks.length}/{projectTasks.length}
                      </Badge>
                    </div>
                    <div className="w-full bg-white/5 rounded-full h-1.5">
                      <div 
                        className="bg-gradient-to-r from-primary to-blue-500 h-1.5 rounded-full transition-all"
                        style={{ width: `${projectTasks.length > 0 ? (completedProjectTasks.length / projectTasks.length) * 100 : 0}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* All Tasks List */}
      <Card className="glass-panel border-white/5 bg-card/50">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg text-white">تمام وظایف</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {myTasks.length === 0 ? (
              <p className="text-sm text-slate-400 text-center py-8">وظیفه‌ای برای شما ندارید</p>
            ) : (
              myTasks.map(task => (
                <div 
                  key={task.id}
                  onClick={() => {
                    setSelectedTask(task);
                    setIsModalOpen(true);
                  }}
                  className="p-3 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-pointer group"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white group-hover:text-primary transition-colors truncate">{task.title}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{projects.find(p => p.id === task.projectId)?.title}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <Badge variant="outline" className={`${getPriorityColor(task.priority)} text-xs border`}>
                        {getPriorityLabel(task.priority)}
                      </Badge>
                      <Badge className={`text-xs ${
                        task.status === 'done' ? 'bg-emerald-500' : 
                        task.status === 'in_progress' ? 'bg-primary' : 
                        'bg-slate-600'
                      }`}>
                        {getStatusLabel(task.status)}
                      </Badge>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      <TaskModal task={selectedTask} open={isModalOpen} onOpenChange={setIsModalOpen} />
    </div>
  );
}
