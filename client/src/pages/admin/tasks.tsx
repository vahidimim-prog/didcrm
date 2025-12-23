import { useState } from "react";
import { useStore } from "@/lib/store";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Plus, Edit, Trash2 } from "lucide-react";
import { format } from "date-fns-jalali";
import { TaskModal } from "@/components/tasks/TaskModal";
import { TaskDialog } from "@/components/dialogs/TaskDialog";

export default function AdminTasks() {
  const { tasks, users, addTask, updateTask, deleteTask } = useStore();
  const [selectedTaskForModal, setSelectedTaskForModal] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTaskForDialog, setSelectedTaskForDialog] = useState<any>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const getAssignee = (id: string) => users.find(u => u.id === id);

  const handleTaskClick = (task: any) => {
    setSelectedTaskForModal(task);
    setIsModalOpen(true);
  };

  const handleAddTask = () => {
    setSelectedTaskForDialog(null);
    setIsDialogOpen(true);
  };

  const handleEditTask = (task: any) => {
    setSelectedTaskForDialog(task);
    setIsDialogOpen(true);
  };

  const handleSaveTask = (task: any) => {
    if (selectedTaskForDialog) {
      updateTask(task);
    } else {
      addTask(task);
    }
    setSelectedTaskForDialog(null);
  };

  const handleDeleteTask = (id: string) => {
    if (confirm("آیا مطمئن هستید؟")) {
      deleteTask(id);
    }
  };

  const getPriorityLabel = (priority: string) => {
    switch(priority) {
      case 'urgent': return 'فوری';
      case 'high': return 'بالا';
      case 'medium': return 'متوسط';
      case 'low': return 'پایین';
      default: return priority;
    }
  };

  const getStatusLabel = (status: string) => {
    switch(status) {
      case 'todo': return 'انتظار';
      case 'in_progress': return 'در حال انجام';
      case 'review': return 'بررسی';
      case 'done': return 'تکمیل‌شده';
      default: return status;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">وظایف</h1>
        <Button className="bg-primary text-background hover:bg-primary/90 w-full sm:w-auto" onClick={handleAddTask}>
          <Plus className="ml-2 h-4 w-4" /> وظیفه جدید
        </Button>
      </div>

      <div className="space-y-3 sm:space-y-4">
        {tasks.map((task) => {
          const assignee = getAssignee(task.assigneeId);
          return (
            <Card 
              key={task.id} 
              className="glass-panel border-white/5 bg-card/50 hover:bg-card/70 transition-colors cursor-pointer"
            >
              <CardContent className="p-3 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
                <div 
                  className={`w-1 sm:w-2 h-12 sm:h-12 rounded-full flex-shrink-0 ${task.status === 'done' ? 'bg-emerald-500' : task.status === 'in_progress' ? 'bg-blue-500' : 'bg-slate-500'}`}
                  onClick={() => handleTaskClick(task)}
                />
                
                <div className="flex-1 min-w-0 cursor-pointer w-full" onClick={() => handleTaskClick(task)}>
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <Badge variant="outline" className="text-xs uppercase bg-white/5 text-slate-400 border-white/10">
                      {getPriorityLabel(task.priority)}
                    </Badge>
                    <span className="text-xs text-slate-500 whitespace-nowrap">سررسید: {format(new Date(task.deadline), 'd MMM')}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-white truncate">{task.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-400 truncate">{task.description}</p>
                </div>

                <div className="flex items-center gap-2 sm:gap-4 w-full sm:w-auto flex-wrap sm:flex-nowrap">
                  <div className="flex flex-col items-end text-xs sm:text-sm flex-shrink-0">
                    <span className="text-xs text-slate-500">واگذار شده</span>
                    <div className="flex items-center gap-1 mt-1">
                      <span className="text-white truncate text-xs sm:text-sm">{assignee?.name}</span>
                      <Avatar className="h-6 w-6 flex-shrink-0">
                        <AvatarImage src={assignee?.avatar} />
                        <AvatarFallback className="text-xs">{assignee?.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                    </div>
                  </div>
                  <Badge className={`text-xs flex-shrink-0 ${task.status === 'done' ? 'bg-emerald-500' : 'bg-secondary text-secondary-foreground'}`}>
                    {getStatusLabel(task.status)}
                  </Badge>
                  <div className="flex gap-1 flex-shrink-0">
                    <Button variant="ghost" size="sm" onClick={() => handleEditTask(task)} className="h-8 w-8 p-0 text-slate-400 hover:text-white">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleDeleteTask(task.id)} className="h-8 w-8 p-0 text-rose-400 hover:text-rose-500">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <TaskModal task={selectedTaskForModal} open={isModalOpen} onOpenChange={setIsModalOpen} />
      <TaskDialog task={selectedTaskForDialog} open={isDialogOpen} onOpenChange={setIsDialogOpen} onSave={handleSaveTask} />
    </div>
  );
}
