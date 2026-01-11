import React, { useState } from 'react';
import { BrainCircuit, ArrowRight, Lock, Mail, Loader2, KeyRound, CheckCircle2, UserPlus, ArrowLeft } from 'lucide-react';

interface LoginPageProps {
  onLogin: (email: string) => void;
}

type AuthMode = 'LOGIN' | 'SIGNUP' | 'OTP';

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [mode, setMode] = useState<AuthMode>('LOGIN');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  // Helper to generate random 6-digit OTP
  const generateRandomCode = () => Math.floor(100000 + Math.random() * 900000).toString();

  // Mock function to simulate sending email via Gmail
  const sendOtpEmail = async (email: string, code: string) => {
    // In a real app, this would call your backend API which connects to Gmail SMTP
    console.log(`%c[Gmail Service Simulation]`, 'color: #0ea5e9; font-weight: bold; font-size: 12px;');
    console.log(`To: ${email}`);
    console.log(`Subject: Your NexoMarket Verification Code`);
    console.log(`Body: Your verification code is: ${code}`);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    
    setIsLoading(true);
    // Simulate authentication delay
    setTimeout(() => {
      onLogin(email);
      setIsLoading(false);
    }, 1500);
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    setIsLoading(true);
    
    // Generate Random OTP
    const code = generateRandomCode();
    setGeneratedOtp(code);
    
    // Simulate sending OTP
    await sendOtpEmail(email, code);
    
    setTimeout(() => {
      setIsLoading(false);
      setMode('OTP');
      // Showing the code in the notification for testing purposes
      setNotification(`Verification code sent to ${email}. (Code: ${code})`);
    }, 1500);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp) return;

    setIsLoading(true);
    setTimeout(() => {
      // Verify against the randomly generated OTP
      if (otp === generatedOtp) {
        onLogin(email);
      } else {
        setNotification('Invalid code. Please check your email and try again.');
        setIsLoading(false);
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-sky-500/10 blur-[120px]"></div>
        <div className="absolute top-[60%] -left-[10%] w-[40%] h-[40%] rounded-full bg-indigo-500/10 blur-[100px]"></div>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="flex flex-col items-center justify-center mb-8">
          <div className="bg-gradient-to-br from-sky-500 to-indigo-600 p-3 rounded-2xl shadow-lg shadow-sky-500/20 mb-4">
            <BrainCircuit className="h-10 w-10 text-white" />
          </div>
          <h2 className="text-center text-3xl font-bold tracking-tight text-white">
            NexoMarket AI
          </h2>
          <p className="mt-2 text-center text-sm text-slate-400">
            {mode === 'LOGIN' ? 'Next-Gen Market Intelligence Platform' : mode === 'SIGNUP' ? 'Create your account' : 'Verify your email'}
          </p>
        </div>

        <div className="bg-slate-800/40 backdrop-blur-xl py-8 px-4 shadow-2xl border border-slate-700/50 rounded-2xl sm:px-10">
          
          {notification && (
            <div className={`mb-6 p-3 rounded-lg text-xs font-medium flex items-center gap-2 ${notification.includes('Invalid') ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'}`}>
              {notification.includes('Invalid') ? <Lock className="w-4 h-4"/> : <Mail className="w-4 h-4"/>}
              {notification}
            </div>
          )}

          {mode === 'LOGIN' && (
            <form className="space-y-6" onSubmit={handleLogin}>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-300">
                  Email address
                </label>
                <div className="mt-2 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-slate-500" />
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full pl-10 bg-slate-900/50 border border-slate-600 rounded-lg py-3 text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all sm:text-sm"
                    placeholder="investor@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-slate-300">
                  Password
                </label>
                <div className="mt-2 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-slate-500" />
                  </div>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full pl-10 bg-slate-900/50 border border-slate-600 rounded-lg py-3 text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all sm:text-sm"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    className="h-4 w-4 rounded border-slate-600 bg-slate-900/50 text-sky-500 focus:ring-sky-500 focus:ring-offset-slate-900"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-400">
                    Remember me
                  </label>
                </div>
                <div className="text-sm">
                  <a href="#" className="font-medium text-sky-400 hover:text-sky-300 transition-colors">
                    Forgot password?
                  </a>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-xl shadow-lg shadow-sky-500/20 text-sm font-bold text-white bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-sky-500 disabled:opacity-70 disabled:cursor-not-allowed transition-all transform hover:scale-[1.02] active:scale-[0.98]"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" />
                    Signing In...
                  </>
                ) : (
                  <>
                    Sign In
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </button>

              <div className="text-center mt-4">
                <p className="text-sm text-slate-400">
                  Don't have an account?{' '}
                  <button
                    type="button"
                    onClick={() => { setMode('SIGNUP'); setNotification(null); setEmail(''); setPassword(''); }}
                    className="font-medium text-sky-400 hover:text-sky-300 transition-colors"
                  >
                    Sign up
                  </button>
                </p>
              </div>
            </form>
          )}

          {mode === 'SIGNUP' && (
            <form className="space-y-6" onSubmit={handleSignUp}>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-300">
                  Email address
                </label>
                <div className="mt-2 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-slate-500" />
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full pl-10 bg-slate-900/50 border border-slate-600 rounded-lg py-3 text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all sm:text-sm"
                    placeholder="investor@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-slate-300">
                  Create Password
                </label>
                <div className="mt-2 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-slate-500" />
                  </div>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full pl-10 bg-slate-900/50 border border-slate-600 rounded-lg py-3 text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all sm:text-sm"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-xl shadow-lg shadow-emerald-500/20 text-sm font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-emerald-500 disabled:opacity-70 disabled:cursor-not-allowed transition-all transform hover:scale-[1.02] active:scale-[0.98]"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" />
                    Sending Code...
                  </>
                ) : (
                  <>
                    Sign Up & Send OTP
                    <UserPlus className="ml-2 h-4 w-4" />
                  </>
                )}
              </button>

              <div className="text-center mt-4">
                <p className="text-sm text-slate-400">
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => { setMode('LOGIN'); setNotification(null); setEmail(''); setPassword(''); }}
                    className="font-medium text-sky-400 hover:text-sky-300 transition-colors"
                  >
                    Sign in
                  </button>
                </p>
              </div>
            </form>
          )}

          {mode === 'OTP' && (
            <form className="space-y-6" onSubmit={handleVerifyOtp}>
              <div className="text-center mb-4">
                <div className="inline-flex items-center justify-center p-3 bg-slate-800 rounded-full mb-3">
                  <Mail className="h-6 w-6 text-emerald-400" />
                </div>
                <h3 className="text-lg font-medium text-white">Enter Verification Code</h3>
                <p className="text-xs text-slate-400 mt-1">
                  We've sent a 6-digit code to <span className="text-slate-300 font-semibold">{email}</span>
                </p>
              </div>

              <div>
                <label htmlFor="otp" className="sr-only">
                  OTP Code
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <KeyRound className="h-5 w-5 text-slate-500" />
                  </div>
                  <input
                    id="otp"
                    name="otp"
                    type="text"
                    required
                    maxLength={6}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                    className="block w-full pl-10 text-center tracking-[0.5em] font-mono text-xl bg-slate-900/50 border border-slate-600 rounded-lg py-3 text-slate-100 placeholder-slate-600 focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                    placeholder="000000"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-xl shadow-lg shadow-emerald-500/20 text-sm font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-emerald-500 disabled:opacity-70 disabled:cursor-not-allowed transition-all transform hover:scale-[1.02] active:scale-[0.98]"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" />
                    Verifying...
                  </>
                ) : (
                  <>
                    Verify & Create Account
                    <CheckCircle2 className="ml-2 h-4 w-4" />
                  </>
                )}
              </button>

              <div className="text-center mt-4">
                <button
                  type="button"
                  onClick={() => { setMode('SIGNUP'); setNotification(null); }}
                  className="flex items-center justify-center w-full text-sm text-slate-500 hover:text-slate-400 transition-colors"
                >
                  <ArrowLeft className="w-3 h-3 mr-1" /> Back to Sign Up
                </button>
              </div>
            </form>
          )}

          {/* Social Logins - Only show on Login/Signup */}
          {mode !== 'OTP' && (
            <div className="mt-8">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-700" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-3 bg-slate-800/0 text-slate-500 backdrop-blur-sm">
                    Or continue with
                  </span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <button
                  type="button"
                  className="w-full inline-flex justify-center py-2.5 px-4 border border-slate-600 rounded-lg shadow-sm bg-slate-800/50 hover:bg-slate-700 text-sm font-medium text-slate-300 transition-all hover:border-slate-500"
                >
                  <span className="sr-only">Google</span>
                  <svg className="h-5 w-5" aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
                  </svg>
                </button>
                <button
                  type="button"
                  className="w-full inline-flex justify-center py-2.5 px-4 border border-slate-600 rounded-lg shadow-sm bg-slate-800/50 hover:bg-slate-700 text-sm font-medium text-slate-300 transition-all hover:border-slate-500"
                >
                  <span className="sr-only">GitHub</span>
                  <svg className="h-5 w-5" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>
          )}
        </div>
        
        <div className="mt-6 text-center">
           <p className="text-xs text-slate-500">
             By signing in, you agree to our <a href="#" className="underline hover:text-slate-400">Terms of Service</a> and <a href="#" className="underline hover:text-slate-400">Privacy Policy</a>.
           </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;