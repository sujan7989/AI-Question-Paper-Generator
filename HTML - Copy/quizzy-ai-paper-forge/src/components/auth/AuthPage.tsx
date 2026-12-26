import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LoginForm } from '@/components/LoginForm';
import { SignUpForm } from '@/components/auth/SignUpForm';
import { useAuth } from '@/contexts/AuthContext';
import { GraduationCap, Sparkles } from 'lucide-react';

export function AuthPage() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div
        className="flex min-h-screen w-full flex-col items-center justify-center relative"
        style={{
          background:
            'linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #312e81 100%)',
        }}
      >
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-4" />
          <p className="text-white font-semibold text-lg">Loading...</p>
          <p className="text-white/70 text-sm mt-1">
            Checking authentication status...
          </p>
        </div>
      </div>
    );
  }

  if (user) {
    window.location.href = '/';
    return null;
  }

  return (
    <div
      className="flex min-h-screen w-full flex-col relative overflow-hidden"
      style={{
        background:
          'linear-gradient(135deg, #0f172a 0%, #1e3a8a 48%, #4c1d95 100%)',
      }}
    >
      {/* Ambient glowing orbs */}
      <div
        className="animate-orb-1 absolute -top-28 -left-24 h-96 w-96 rounded-full blur-3xl opacity-35 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #38bdf8, transparent 70%)' }}
      />
      <div
        className="animate-orb-2 absolute -bottom-28 -right-24 h-[28rem] w-[28rem] rounded-full blur-3xl opacity-35 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #a855f7, transparent 70%)' }}
      />

      <div className="flex items-center justify-center min-h-screen relative z-10 px-4 py-8">
        <div className="w-full max-w-md space-y-5 view-enter">
          {/* Branding */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center gap-2.5">
              <div className="bg-white/15 backdrop-blur-md border border-white/25 rounded-2xl p-2.5 shadow-lg">
                <GraduationCap className="h-7 w-7 text-white" />
              </div>
              <span className="text-3xl font-bold text-white tracking-tight drop-shadow">
                QuestionCraft AI
              </span>
            </div>
            <p className="text-white/80 text-sm flex items-center justify-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
              AI-powered question paper generation for universities
            </p>
          </div>

          <div
            className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/40 overflow-hidden"
            style={{ colorScheme: 'light' }}
          >
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-slate-100/90 rounded-none p-1 h-12">
                <TabsTrigger
                  value="login"
                  className="font-semibold text-sm rounded-lg text-slate-600 data-[state=active]:bg-white data-[state=active]:text-slate-900 data-[state=active]:shadow-sm transition-all"
                >
                  Login
                </TabsTrigger>
                <TabsTrigger
                  value="signup"
                  className="font-semibold text-sm rounded-lg text-slate-600 data-[state=active]:bg-white data-[state=active]:text-slate-900 data-[state=active]:shadow-sm transition-all"
                >
                  Sign Up
                </TabsTrigger>
              </TabsList>
              <TabsContent value="login" className="m-0 view-enter">
                <Card className="border-0 shadow-none bg-transparent">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-2xl font-bold text-slate-900">
                      Welcome back
                    </CardTitle>
                    <CardDescription className="text-sm text-slate-600">
                      Sign in to your account to continue.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <LoginForm />
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="signup" className="m-0 view-enter">
                <Card className="border-0 shadow-none bg-transparent">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-2xl font-bold text-slate-900">
                      Create account
                    </CardTitle>
                    <CardDescription className="text-sm text-slate-600">
                      Sign up to start generating question papers.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <SignUpForm />
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
