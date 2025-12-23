import { useState } from "react";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Calendar, Edit, Trash2 } from "lucide-react";
import { format } from "date-fns-jalali";
import { ProjectDialog } from "@/components/dialogs/ProjectDialog";

export default function Projects() {
  const { projects, addProject, updateProject, deleteProject } = useStore();
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleSave = (project: any) => {
    if (selectedProject) {
      updateProject(project);
    } else {
      addProject(project);
    }
    setSelectedProject(null);
  };

  const handleDelete = (id: string) => {
    if (confirm("آیا مطمئن هستید؟")) {
      deleteProject(id);
    }
  };

  const handleEdit = (project: any) => {
    setSelectedProject(project);
    setIsDialogOpen(true);
  };

  const handleAdd = () => {
    setSelectedProject(null);
    setIsDialogOpen(true);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">پروژه‌ها</h1>
        <Button className="bg-primary text-background hover:bg-primary/90 w-full sm:w-auto" onClick={handleAdd}>
          <Plus className="ml-2 h-4 w-4" /> پروژه جدید
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {projects.map((project) => (
          <Card key={project.id} className="glass-panel border-white/5 bg-card/50 hover:bg-card/70 transition-all group flex flex-col">
            <CardHeader className="pb-3 flex-1">
              <div className="flex justify-between items-start gap-2">
                <Badge variant="outline" className={`text-xs flex-shrink-0 ${project.status === 'active' ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" : project.status === 'completed' ? "bg-blue-500/10 text-blue-500 border-blue-500/20" : "bg-slate-500/10 text-slate-400"}`}>
                  {project.status === 'active' ? 'فعال' : project.status === 'completed' ? 'تکمیل‌شده' : 'معلق'}
                </Badge>
                <div className="flex gap-1 flex-shrink-0">
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-white" onClick={() => handleEdit(project)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-rose-500 hover:text-rose-600" onClick={() => handleDelete(project.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <CardTitle className="text-lg sm:text-xl text-white mt-2 group-hover:text-primary transition-colors line-clamp-2">{project.title}</CardTitle>
              <CardDescription className="text-slate-400 line-clamp-2 h-10 text-xs sm:text-sm">{project.description}</CardDescription>
            </CardHeader>
            <CardContent className="py-3">
               <div className="flex items-center text-xs sm:text-sm text-slate-500 gap-2 flex-wrap">
                 <Calendar className="h-4 w-4 flex-shrink-0" />
                 <span className="truncate">{format(new Date(project.startDate), 'd MMM')} - {format(new Date(project.endDate), 'd MMM yyyy')}</span>
               </div>
            </CardContent>
            <CardFooter className="border-t border-white/5 pt-3">
              <Button variant="outline" className="w-full border-white/10 text-slate-300 hover:text-white hover:bg-white/5 text-sm">جزئیات</Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <ProjectDialog
        project={selectedProject}
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onSave={handleSave}
      />
    </div>
  );
}
