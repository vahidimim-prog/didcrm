import { useState } from 'react';
import { useStore } from '@/lib/store';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { motion } from 'framer-motion';

export default function Login() {
  const [email, setEmail] = useState('admin@did.studio');
  const [password, setPassword] = useState('admin');
  const { login } = useStore();
  const [, setLocation] = useLocation();
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(email, password)) {
      // Redirect handled in store
    } else {
      setError('ایمیل یا رمز عبور نادرست است');
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background relative overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-secondary/20 rounded-full blur-[120px]" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="z-10 w-full max-w-md px-4"
      >
        <Card className="glass-panel border-white/10 shadow-2xl">
          <CardHeader className="text-center space-y-4 pb-8">
            <div className="mx-auto w-16 h-16 bg-primary/20 rounded-xl flex items-center justify-center mb-2 backdrop-blur-md border border-white/10">
              <div className="w-8 h-8 bg-primary rounded-lg transform rotate-45" />
            </div>
            <CardTitle className="text-3xl font-bold tracking-tight text-white">Did Studio</CardTitle>
            <CardDescription className="text-slate-400 text-lg">
              سامانه مدیریت شرکت تبلیغاتی
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-slate-300">ایمیل</Label>
                <Input 
                  id="email" 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-black/20 border-white/10 text-white placeholder:text-slate-500 focus:border-primary/50 focus:ring-primary/20"
                  placeholder="name@did.studio"
                  dir="ltr"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="text-slate-300">رمز عبور</Label>
                <Input 
                  id="password" 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-black/20 border-white/10 text-white placeholder:text-slate-500 focus:border-primary/50 focus:ring-primary/20"
                  dir="ltr"
                />
              </div>
              
              {error && <p className="text-destructive text-sm text-center font-medium">{error}</p>}

              <Button type="submit" className="w-full h-11 text-base font-semibold bg-primary hover:bg-primary/90 text-background transition-all hover:scale-[1.02]">
                ورود
              </Button>
            </form>

            <div className="mt-8 text-center text-xs text-slate-500 space-y-1">
              <p className="font-semibold">اطلاعات دسترسی نمایشی:</p>
              <p>مدیر: admin@did.studio / admin</p>
              <p>کارمند: sarah@did.studio / user</p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
