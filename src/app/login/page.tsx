"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { User, Lock, Eye, EyeOff } from "lucide-react";
import styles from "./Login.module.css";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      router.push("/workspace-selection");
    }, 800);
  };

  return (
    <div className={styles.container}>
      <div className={styles.brandSection}>
         <div>
            <div className={styles.logoArea}>
               <img src="/logo.png" alt="OnBeeX Logo" width={48} height={48} style={{ borderRadius: 8, objectFit: 'contain' }} />
               <span style={{ fontSize: '2.5rem', fontWeight: 700, letterSpacing: '-0.5px' }}>OnBeeX</span>
            </div>
            <div className={styles.logoSubtitle}>Powering Business Growth</div>
         </div>

         <div className={styles.brandContent}>
            <h1>Welcome Back!</h1>
            <p>Sign in to access your OnBeeX Sales Platform and grow businesses smarter.</p>
         </div>
      </div>

      <div className={styles.formSection}>
         <div className={styles.loginCard}>
            <h2>Sign In to OnBeeX</h2>
            <form onSubmit={handleLogin}>
               <div className={styles.inputGroup}>
                  <label>Email</label>
                  <div className={styles.inputWrapper}>
                     <User size={18} className={styles.inputIcon} />
                     <input type="email" placeholder="name@onbeex.com" required />
                  </div>
               </div>

               <div className={styles.inputGroup}>
                  <label>Password</label>
                  <div className={styles.inputWrapper}>
                     <Lock size={18} className={styles.inputIcon} />
                     <input 
                        type={showPassword ? "text" : "password"} 
                        placeholder="••••••••" 
                        required 
                     />
                     {showPassword ? (
                        <EyeOff size={18} className={styles.inputRightIcon} onClick={() => setShowPassword(false)} />
                     ) : (
                        <Eye size={18} className={styles.inputRightIcon} onClick={() => setShowPassword(true)} />
                     )}
                  </div>
               </div>

               <div className={styles.formOptions}>
                  <label className={styles.checkboxLabel}>
                     <input type="checkbox" /> Remember me
                  </label>
                  <Link href="/forgot-password" className={styles.forgotLink}>Forgot password?</Link>
               </div>

               <button type="submit" className={styles.submitBtn} disabled={loading}>
                  {loading ? "Signing In..." : "Sign In"}
               </button>

               <div className={styles.termsText}>
                  By signing in, you agree to OnBeeX <Link href="#">Terms</Link> and <Link href="#">Privacy Policy</Link>.
               </div>
            </form>
         </div>
      </div>
    </div>
  );
}
