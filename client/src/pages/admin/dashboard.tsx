import { useStore } from "@/lib/store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, ArrowDownRight, Users, Briefcase, CheckSquare, DollarSign } from "lucide-react";
import { format } from "date-fns-jalali";

function StatCard({ title, value, subtext, icon: Icon, color }: any) {
  return (
    <Card className="glass-panel border-white/5 bg-card/50 hover:bg-card/70 transition-all">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs text-slate-400 font-medium">{title}</p>
            <p className="text-2xl font-bold text-white mt-2">{value}</p>
            <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
              {subtext.includes('+') ? <ArrowUpRight className="h-3 w-3 text-emerald-500" /> : null}
              {subtext}
            </p>
          </div>
          <div className={`p-2 rounded-lg ${color}`}>
            <Icon className="h-5 w-5" />
          </div>
        </div>
      </CardHeader>
    </Card>
  );
}

export default function AdminDashboard() {
  const { users, projects, tasks, financials } = useStore();

  const totalProjects = projects.length;
  const activeProjects = projects.filter(p => p.status === 'active').length;
  const completedTasks = tasks.filter(t => t.status === 'done').length;
  const totalTasks = tasks.length;
  const totalEmployees = users.filter(u => u.role === 'employee').length;
  
  const totalIncome = financials.filter(f => f.type === 'income').reduce((acc, curr) => acc + curr.amount, 0);
  const totalCost = financials.filter(f => f.type !== 'income').reduce((acc, curr) => acc + curr.amount, 0);
  const balance = totalIncome - totalCost;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">داشبورد</h1>
          <p className="text-slate-400 mt-2">خلاصه عملکرد شرکت</p>
        </div>
        <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
          {format(new Date(), 'd MMMM yyyy')}
        </Badge>
      </div>

      {/* KPI Stats */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard 
          title="درآمد خالص" 
          value={`${(balance / 1000000).toFixed(1)}M`} 
          subtext="+12% نسبت به ماه گذشته" 
          icon={DollarSign}
          color="bg-emerald-500/20 text-emerald-400"
        />
        <StatCard 
          title="پروژه‌های فعال" 
          value={`${activeProjects}/${totalProjects}`} 
          subtext="درجریان اجرا" 
          icon={Briefcase}
          color="bg-blue-500/20 text-blue-400"
        />
        <StatCard 
          title="وظایف تکمیل" 
          value={`${completedTasks}/${totalTasks}`} 
          subtext={`${Math.round((completedTasks/totalTasks)*100)}% کامل`} 
          icon={CheckSquare}
          color="bg-emerald-500/20 text-emerald-400"
        />
        <StatCard 
          title="تیم فعال" 
          value={totalEmployees} 
          subtext="عضو" 
          icon={Users}
          color="bg-purple-500/20 text-purple-400"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Projects Section - Takes 2 columns */}
        <div className="lg:col-span-2">
          <Card className="glass-panel border-white/5 bg-card/50 h-full">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg text-white flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-blue-400" />
                پروژه‌های اخیر
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {projects.map(project => (
                  <div key={project.id} className="p-4 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 transition-colors group cursor-pointer">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-white group-hover:text-primary transition-colors">{project.title}</p>
                        <p className="text-sm text-slate-400 mt-1">{project.description}</p>
                        <p className="text-xs text-slate-500 mt-2">
                          {format(new Date(project.startDate), 'd MMM')} - {format(new Date(project.endDate), 'd MMM yyyy')}
                        </p>
                      </div>
                      <Badge className={`${project.status === 'active' ? 'bg-emerald-500' : 'bg-slate-600'} whitespace-nowrap`}>
                        {project.status === 'active' ? 'فعال' : 'تکمیل‌شده'}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Finance Summary - Takes 1 column */}
        <div>
          <Card className="glass-panel border-white/5 bg-card/50 h-full">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg text-white flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-emerald-400" />
                مالی
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                  <p className="text-xs text-emerald-400 mb-1">درآمد</p>
                  <p className="text-xl font-bold text-emerald-500">{(totalIncome / 1000000).toFixed(1)}M</p>
                </div>
                <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/20">
                  <p className="text-xs text-rose-400 mb-1">هزینه</p>
                  <p className="text-xl font-bold text-rose-500">{(totalCost / 1000000).toFixed(1)}M</p>
                </div>
                <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
                  <p className="text-xs text-primary mb-1">خالص</p>
                  <p className={`text-xl font-bold ${balance >= 0 ? 'text-primary' : 'text-rose-500'}`}>
                    {(balance / 1000000).toFixed(1)}M
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Tasks Activity */}
      <Card className="glass-panel border-white/5 bg-card/50">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg text-white flex items-center gap-2">
            <CheckSquare className="h-5 w-5 text-primary" />
            فعالیت وظایف
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {tasks.slice(0, 6).map(task => (
              <div key={task.id} className="p-3 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 transition-colors group cursor-pointer">
                <p className="font-medium text-white text-sm group-hover:text-primary transition-colors truncate">{task.title}</p>
                <div className="flex items-center justify-between mt-2">
                  <Badge variant="outline" className={`text-xs ${
                    task.priority === 'urgent' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' : 
                    task.priority === 'high' ? 'bg-orange-500/10 text-orange-400 border-orange-500/20' :
                    'bg-slate-500/10 text-slate-400 border-slate-500/20'
                  }`}>
                    {task.priority === 'urgent' ? 'فوری' : task.priority === 'high' ? 'بالا' : 'عادی'}
                  </Badge>
                  <Badge className={`text-xs ${
                    task.status === 'done' ? 'bg-emerald-500' :
                    task.status === 'in_progress' ? 'bg-primary' :
                    'bg-slate-600'
                  }`}>
                    {task.status === 'done' ? '✓' : task.status === 'in_progress' ? '⟳' : '⊙'}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
