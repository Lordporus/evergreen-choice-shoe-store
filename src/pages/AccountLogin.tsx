import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { Leaf, Eye, EyeOff, Mail, Lock, User as UserIcon, CheckCircle, ArrowRight } from 'lucide-react';
import PexelsImage from '../components/PexelsImage';
import { useAuth } from '../store/authStore';

export default function AccountLogin() {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    confirmPassword: '',
    agreeTerms: false
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';
    
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 8) newErrors.password = 'Minimum 8 characters';

    if (mode === 'signup') {
      if (!formData.firstName) newErrors.firstName = 'Required';
      if (!formData.lastName) newErrors.lastName = 'Required';
      if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
      if (!formData.agreeTerms) newErrors.agreeTerms = 'You must agree to terms';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    try {
      if (mode === 'signin') {
        await login(formData.email, 'Sarah'); // Simulating Sarah for now
      } else {
        await register(formData.email, formData.firstName);
      }
      navigate('/');
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const passwordStrength = () => {
    let score = 0;
    if (formData.password.length >= 8) score++;
    if (/[0-9]/.test(formData.password)) score++;
    if (/[A-Z]/.test(formData.password)) score++;
    if (/[^A-Za-z0-9]/.test(formData.password)) score++;
    return score;
  };

  return (
    <div className="min-h-screen bg-(--bg-primary) flex">
      {/* Left Panel: Image (Desktop Only) */}
      <div className="hidden lg:block w-[45%] relative overflow-hidden">
        <PexelsImage 
          query="sustainable shoes woman walking outdoors golden hour" 
          orientation="portrait" 
          alt="Walk with purpose"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/35" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Leaf className="w-12 h-12 mb-6 mx-auto text-(--accent-green)" />
            <h1 className="text-5xl font-serif mb-4">Evergreen Choice</h1>
            <p className="text-xl font-sans italic opacity-90 mb-8">Walk With Purpose.</p>
            <div className="w-12 h-px bg-white/30 mb-8 mx-auto" />
            <p className="text-sm font-mono uppercase tracking-widest opacity-70">Join 140,000+ conscious walkers.</p>
          </motion.div>
        </div>
      </div>

      {/* Right Panel: Form */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-12 lg:p-24 bg-(--bg-secondary)">
        <div className="w-full max-w-[420px]">
          {/* Logo for mobile */}
          <div className="lg:hidden flex flex-col items-center mb-12">
            <Leaf className="w-10 h-10 mb-4 text-(--accent-green)" />
            <h1 className="text-3xl font-serif text-(--accent-green)">Evergreen Choice</h1>
          </div>

          {/* Tab Toggle */}
          <div className="flex gap-8 mb-12 border-b border-charcoal/5">
            <button 
              onClick={() => setMode('signin')}
              className={`pb-4 text-sm font-mono uppercase tracking-widest transition-all relative ${
                mode === 'signin' ? 'text-charcoal' : 'text-charcoal/30'
              }`}
            >
              Sign In
              {mode === 'signin' && (
                <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-(--accent-green)" />
              )}
            </button>
            <button 
              onClick={() => setMode('signup')}
              className={`pb-4 text-sm font-mono uppercase tracking-widest transition-all relative ${
                mode === 'signup' ? 'text-charcoal' : 'text-charcoal/30'
              }`}
            >
              Create Account
              {mode === 'signup' && (
                <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-(--accent-green)" />
              )}
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-8">
                <h2 className="text-3xl font-serif mb-2">
                  {mode === 'signin' ? 'Welcome back.' : 'Join the Circle.'}
                </h2>
                <p className="text-(--text-primary)/60 text-sm">
                  {mode === 'signin' ? 'Sign in to your Evergreen Circle account.' : 'Create your Evergreen Choice account.'}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {mode === 'signup' && (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono uppercase tracking-widest text-charcoal/40">First Name</label>
                      <input 
                        type="text" 
                        placeholder="Sarah"
                        className={`w-full bg-white border ${errors.firstName ? 'border-red-500' : 'border-charcoal/10'} px-4 py-3 rounded-sm focus:outline-none focus:ring-2 focus:ring-(--accent-green)/20 transition-all`}
                        value={formData.firstName}
                        onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono uppercase tracking-widest text-charcoal/40">Last Name</label>
                      <input 
                        type="text" 
                        placeholder="Jenkins"
                        className={`w-full bg-white border ${errors.lastName ? 'border-red-500' : 'border-charcoal/10'} px-4 py-3 rounded-sm focus:outline-none focus:ring-2 focus:ring-(--accent-green)/20 transition-all`}
                        value={formData.lastName}
                        onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-1">
                  <label className="text-[10px] font-mono uppercase tracking-widest text-charcoal/40">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal/30" />
                    <input 
                      type="email" 
                      placeholder="you@example.com"
                      className={`w-full bg-white border ${errors.email ? 'border-red-500' : 'border-charcoal/10'} pl-12 pr-4 py-3 rounded-sm focus:outline-none focus:ring-2 focus:ring-(--accent-green)/20 transition-all`}
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                  {errors.email && <p className="text-[10px] text-red-500 mt-1">{errors.email}</p>}
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono uppercase tracking-widest text-charcoal/40">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal/30" />
                    <input 
                      type={showPassword ? 'text' : 'password'} 
                      placeholder="Your password"
                      className={`w-full bg-white border ${errors.password ? 'border-red-500' : 'border-charcoal/10'} pl-12 pr-12 py-3 rounded-sm focus:outline-none focus:ring-2 focus:ring-(--accent-green)/20 transition-all`}
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-charcoal/30 hover:text-charcoal transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.password && <p className="text-[10px] text-red-500 mt-1">{errors.password}</p>}
                  
                  {mode === 'signup' && formData.password && (
                    <div className="mt-2 space-y-1">
                      <div className="flex gap-1 h-1">
                        {[1, 2, 3, 4].map((s) => (
                          <div 
                            key={s} 
                            className={`flex-1 rounded-full transition-all duration-500 ${
                              s <= passwordStrength() 
                                ? passwordStrength() <= 1 ? 'bg-red-500' : passwordStrength() <= 2 ? 'bg-orange-500' : passwordStrength() <= 3 ? 'bg-yellow-500' : 'bg-green-500'
                                : 'bg-charcoal/5'
                            }`} 
                          />
                        ))}
                      </div>
                      <p className="text-[9px] font-mono uppercase tracking-widest text-charcoal/40">
                        Strength: {['Weak', 'Fair', 'Good', 'Strong'][passwordStrength() - 1] || 'None'}
                      </p>
                    </div>
                  )}
                </div>

                {mode === 'signup' && (
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono uppercase tracking-widest text-charcoal/40">Confirm Password</label>
                    <input 
                      type="password" 
                      placeholder="Confirm your password"
                      className={`w-full bg-white border ${errors.confirmPassword ? 'border-red-500' : 'border-charcoal/10'} px-4 py-3 rounded-sm focus:outline-none focus:ring-2 focus:ring-(--accent-green)/20 transition-all`}
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                    />
                    {errors.confirmPassword && <p className="text-[10px] text-red-500 mt-1">{errors.confirmPassword}</p>}
                  </div>
                )}

                <div className="flex items-center justify-between pt-2">
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <div className="relative">
                      <input 
                        type="checkbox" 
                        className="sr-only"
                        checked={mode === 'signin' ? true : formData.agreeTerms}
                        onChange={(e) => setFormData({...formData, agreeTerms: e.target.checked})}
                      />
                      <div className={`w-4 h-4 border rounded-sm transition-all ${
                        (mode === 'signin' ? true : formData.agreeTerms) ? 'bg-(--accent-green) border-(--accent-green)' : 'border-charcoal/20 group-hover:border-charcoal/40'
                      }`}>
                        {(mode === 'signin' ? true : formData.agreeTerms) && <CheckCircle className="w-3 h-3 text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />}
                      </div>
                    </div>
                    <span className="text-xs text-charcoal/60">
                      {mode === 'signin' ? 'Remember me' : 'I agree to the Terms & Privacy Policy'}
                    </span>
                  </label>
                  {mode === 'signin' && (
                    <button type="button" className="text-xs text-(--accent-green) font-medium hover:underline">
                      Forgot Password?
                    </button>
                  )}
                </div>

                <button 
                  type="submit" 
                  disabled={isLoading}
                  className="w-full btn-primary py-4 rounded-sm font-serif text-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      {mode === 'signin' ? 'Sign In' : 'Create Account'}
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <div className="relative py-4">
                  <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-charcoal/5"></div></div>
                  <div className="relative flex justify-center text-[10px] uppercase tracking-widest text-charcoal/30 bg-(--bg-secondary) px-4">Or continue with</div>
                </div>

                <button 
                  type="button"
                  className="w-full bg-white border border-charcoal/10 py-3 rounded-sm flex items-center justify-center gap-3 hover:bg-charcoal/5 transition-colors"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  <span className="text-sm font-medium">Google</span>
                </button>
              </form>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
