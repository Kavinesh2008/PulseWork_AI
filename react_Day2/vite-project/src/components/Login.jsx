import {useForm} from "react-hook-form";
import {z} from "zod";
import {zodResolver} from "@hookform/resolvers/zod";
import axios from 'axios';
import {useNavigate} from 'react-router-dom';
import styles from './login.module.css'; // Make sure this matches your exact CSS filename

let schema = z.object({
    email:z.string().email("Enter valid email"),
    password:z.string().min(7,"Enter valid password")
})

function Login()
{
    let navigate = useNavigate();
    let {register,handleSubmit,formState:{errors}} = useForm({resolver:zodResolver(schema)});
    async function loginUser(userCred)
    {
        try{
            let response = await axios.post("http://localhost:7175/login",userCred);
            console.log(response.data);
            localStorage.setItem("Token",response.data.token);
            alert(response.data.message);
            setTimeout(()=>{
                 navigate("/");
            },3000)
        }catch(err){
            console.log(err);
        }
    }
    return(
        <div className={styles.pageWrapper}>
            <div className={styles.authCard}>
                
                {/* Left Side: Your Form */}
                <div className={styles.leftPanel}>
                    <svg className={styles.topWatermark} viewBox="0 0 120 120" fill="none">
                        <path
                            d="M15 95C15 45 55 15 105 15C105 65 75 105 25 105C21 105 18 101 15 95Z"
                            stroke="currentColor"
                            strokeWidth="6"
                            strokeLinecap="round"
                        />
                        <path
                            d="M22 98C48 72 72 48 98 22"
                            stroke="currentColor"
                            strokeWidth="5"
                            strokeLinecap="round"
                        />
                    </svg>

                    <div className={styles.formContainer}>
                        <h1 className={styles.title}>Login</h1>
                        <p className={styles.subtitle}>Welcome back to Nutrify — track your daily nutrition</p>

                        <form onSubmit={handleSubmit(loginUser)}>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>Enter Email</label>
                                <input
                                    type="email"
                                    placeholder="Enter email ID: "
                                    className={styles.input}
                                    {...register("email")}
                                />
                                <p className={styles.errorText}>{errors.email?.message}</p>
                            </div>

                            <div className={styles.formGroup}>
                                <label className={styles.label}>Enter Password</label>
                                <div className={styles.inputWrapper}>
                                    <input
                                        type="password"
                                        placeholder="Enter password: "
                                        className={`${styles.input} ${styles.inputWithIcon}`}
                                        {...register("password")}
                                    />
                                    <span className={styles.inputIcon}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                                            <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                                        </svg>
                                    </span>
                                </div>
                                <p className={styles.errorText}>{errors.password?.message}</p>
                            </div>

                            <button type="submit" className={styles.submitBtn}>Submit</button>
                        </form>
                    </div>

                    <div className={styles.brandFooter}>
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/>
                            <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
                        </svg>
                        <span>Nutrify</span>
                    </div>
                </div>

                {/* Right Side: Nutrify Diet Dashboard Preview */}
                <div className={styles.rightPanel}>
                    <svg className={styles.bgRings} viewBox="0 0 400 600" fill="none">
                        <circle cx="40" cy="300" r="220" stroke="#ffffff" strokeWidth="18" />
                        <circle cx="40" cy="300" r="280" stroke="#ffffff" strokeWidth="10" />
                    </svg>

                    <div className={styles.showcaseFrame}>
                        <div className={styles.cardsTopRow}>
                            <div className={styles.widgetCard}>
                                <h4 className={styles.widgetTitle}>Daily Calorie Goal</h4>
                                <div className={styles.ringWrapper}>
                                    <svg width="104" height="104" viewBox="0 0 100 100">
                                        <circle cx="50" cy="50" r="40" fill="none" stroke="#f1f5f9" strokeWidth="10" />
                                        <circle
                                            cx="50"
                                            cy="50"
                                            r="40"
                                            fill="none"
                                            stroke="#f97316"
                                            strokeWidth="10"
                                            strokeDasharray="251.2"
                                            strokeDashoffset="62.8"
                                            strokeLinecap="round"
                                            transform="rotate(-90 50 50)"
                                        />
                                    </svg>
                                    <span className={styles.ringValue}>75%</span>
                                </div>
                            </div>

                            <div className={`${styles.widgetCard} ${styles.widgetCardOffset}`}>
                                <div className={styles.ringWrapper} style={{ width: 88, height: 88 }}>
                                    <svg width="88" height="88" viewBox="0 0 100 100">
                                        <circle cx="50" cy="50" r="36" fill="none" stroke="#10b981" strokeWidth="16" strokeDasharray="113 226" transform="rotate(-90 50 50)" />
                                        <circle cx="50" cy="50" r="36" fill="none" stroke="#06b6d4" strokeWidth="16" strokeDasharray="68 226" strokeDashoffset="-113" transform="rotate(-90 50 50)" />
                                        <circle cx="50" cy="50" r="36" fill="none" stroke="#8b5cf6" strokeWidth="16" strokeDasharray="45 226" strokeDashoffset="-181" transform="rotate(-90 50 50)" />
                                    </svg>
                                </div>
                                <div className={styles.donutStat}>
                                    <span className={styles.statBadge}>kcal</span>
                                    <span>1,650</span>
                                </div>
                                <div className={styles.donutSub}>Intake Today</div>
                            </div>
                        </div>

                        <div className={styles.widgetCard}>
                            <h4 className={styles.widgetTitle}>Nutrition Overview</h4>
                            <div className={styles.miniRingsGrid}>
                                <div className={styles.miniRingItem}>
                                    <div className={styles.miniRingBox}>
                                        <svg width="58" height="58" viewBox="0 0 60 60">
                                            <circle cx="30" cy="30" r="24" fill="none" stroke="#f1f5f9" strokeWidth="5" />
                                            <circle cx="30" cy="30" r="24" fill="none" stroke="#06b6d4" strokeWidth="5" strokeDasharray="150.8" strokeDashoffset="27" strokeLinecap="round" transform="rotate(-90 30 30)" />
                                        </svg>
                                        <span className={styles.miniRingVal}>82%</span>
                                    </div>
                                    <span className={styles.miniRingLabel}>Protein</span>
                                </div>

                                <div className={styles.miniRingItem}>
                                    <div className={styles.miniRingBox}>
                                        <svg width="58" height="58" viewBox="0 0 60 60">
                                            <circle cx="30" cy="30" r="24" fill="none" stroke="#f1f5f9" strokeWidth="5" />
                                            <circle cx="30" cy="30" r="24" fill="none" stroke="#f97316" strokeWidth="5" strokeDasharray="150.8" strokeDashoffset="52" strokeLinecap="round" transform="rotate(-90 30 30)" />
                                        </svg>
                                        <span className={styles.miniRingVal}>65%</span>
                                    </div>
                                    <span className={styles.miniRingLabel}>Hydration</span>
                                </div>

                                <div className={styles.miniRingItem}>
                                    <div className={styles.miniRingBox}>
                                        <svg width="58" height="58" viewBox="0 0 60 60">
                                            <circle cx="30" cy="30" r="24" fill="none" stroke="#f1f5f9" strokeWidth="5" />
                                            <circle cx="30" cy="30" r="24" fill="none" stroke="#8b5cf6" strokeWidth="5" strokeDasharray="150.8" strokeDashoffset="40" strokeLinecap="round" transform="rotate(-90 30 30)" />
                                        </svg>
                                        <span className={styles.miniRingVal}>3/4</span>
                                    </div>
                                    <span className={styles.miniRingLabel}>Meals Logged</span>
                                </div>
                            </div>
                        </div>

                        <div className={styles.showcaseCaption}>
                            <h3>Manage diet plans with ease</h3>
                            <p>Track your daily calories, macros, and hydration effortlessly across any device.</p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Login;