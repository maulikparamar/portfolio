import Head from "next/head"
import { useEffect, useState } from "react"
import { AiFillGithub, AiFillLinkedin, AiOutlineMail, AiOutlinePhone, AiOutlineDownload, AiOutlineArrowRight } from "react-icons/ai"
import { FiServer, FiDatabase, FiShield, FiClock, FiCpu, FiBox, FiMapPin, FiCalendar } from "react-icons/fi"
import {
    SiDotnet, SiSharp, SiPython, SiJavascript, SiPhp, SiMysql, SiNextdotjs, SiJsonwebtokens,
    SiGit, SiGithub, SiTensorflow, SiPytorch, SiLeetcode, SiOpenjdk, SiGithubactions, SiSocketdotio,
} from "react-icons/si"

/* ----------------------------- Content ----------------------------- */

const links = {
    email: "maulikparamar711@gmail.com",
    phone: "+917435864306",
    phoneText: "+91 74358 64306",
    linkedin: "https://www.linkedin.com/in/mauliksinh-parmar-092a42228/",
    github: "https://github.com/maulikparamar",
    leetcode: "https://leetcode.com/maulikparmar/",
    resume: "/Mauliksinh_Parmar_Resume.pdf",
}

const roles = ["ASP.NET Core APIs", "SQL Server tuning", "Secure authentication", "Machine learning"]

const stats = [
    { value: "2+", label: "Years of experience" },
    { value: "3", label: "Companies worked with" },
    { value: "8.15", label: "M.Tech CGPA" },
    { value: "15 min", label: "Automated order sync" },
]

const focus = [
    { icon: FiServer, title: "REST APIs", text: "Secure, fast APIs in ASP.NET Core." },
    { icon: FiDatabase, title: "Database performance", text: "Queries, indexes and stored procedures in SQL Server." },
    { icon: FiShield, title: "Security", text: "JWT, OTP flows, RSA and AES encryption." },
    { icon: FiClock, title: "Background jobs", text: "Scheduled syncs and fault-tolerant queues." },
]

const experience = [
    {
        company: "Saral Information Technologies Pvt Ltd",
        role: "Software Developer",
        period: "Aug 2024 – Present",
        place: "Ahmedabad, Gujarat",
        current: true,
        points: [
            "Built scheduled background jobs that sync order status from external systems every 15 minutes, keeping client data current without manual work.",
            "Built a fault-tolerant order queue that holds failed or after-hours requests in memory and SQL Server, retries them in the next window, and allows manual resubmission from an admin panel.",
            "Secured client access with JWT and OTP verification, including OTP expiry, regeneration limits and account lockout with a cooldown.",
            "Optimized SQL Server queries, indexes and stored procedures to cut response time and database load.",
        ],
        tags: ["ASP.NET Core", "SQL Server", "JWT", "Background Jobs"],
    },
    {
        company: "The Joy Giving Digimark",
        role: "Full Stack Developer",
        period: "Mar 2021 – Jan 2022",
        place: "Palanpur, Gujarat",
        points: [
            "Integrated the Razorpay payment gateway with automated order confirmations.",
            "Connected the Shiprocket API for shipment creation, live tracking and delivery updates.",
            "Built responsive, SEO-friendly pages in Next.js with faster mobile load times.",
            "Set up Strapi as a headless CMS so the team could edit content without code changes.",
        ],
        tags: ["Next.js", "Razorpay", "Shiprocket", "Strapi"],
    },
    {
        company: "Banas Dairy",
        role: "Full Stack Developer Intern",
        period: "Oct 2020 – Nov 2020",
        place: "Palanpur, Gujarat",
        points: [
            "Built internal web apps in PHP, AJAX and MySQL to digitize booking and availability management.",
            "Developed CRUD modules with server-side validation that replaced paper-based work.",
        ],
        tags: ["PHP", "AJAX", "MySQL"],
    },
]

const projects = [
    {
        icon: FiCpu,
        title: "Stock Market Trade Prediction",
        status: "Ongoing",
        text: "An LSTM model that forecasts stock price trends from historical time-series data.",
        points: [
            "Data cleaning, normalization and sliding-window features",
            "Tuned layers, units, learning rate, sequence length and dropout",
            "Reduced overfitting for more stable forecasts",
        ],
        tags: ["Python", "LSTM", "TensorFlow"],
    },
    {
        icon: FiBox,
        title: "Inventory Management System",
        status: "Windows App",
        text: "A desktop app to manage items, stock levels, purchases and sales.",
        points: [
            "Normalized relational schema in MySQL",
            "Transactional queries keep stock correct during concurrent updates",
        ],
        tags: ["Java", "MySQL", "Desktop"],
    },
]

const skills = [
    {
        group: "Languages",
        items: [
            { name: "C#", icon: SiSharp }, { name: "Java", icon: SiOpenjdk }, { name: "Python", icon: SiPython },
            { name: "JavaScript", icon: SiJavascript }, { name: "PHP", icon: SiPhp }, { name: "SQL", icon: FiDatabase },
        ],
    },
    {
        group: "Backend",
        items: [
            { name: "ASP.NET Core", icon: SiDotnet }, { name: "REST APIs", icon: FiServer }, { name: "WebSockets", icon: SiSocketdotio },
            { name: "Next.js", icon: SiNextdotjs }, { name: "JWT", icon: SiJsonwebtokens }, { name: "RSA / AES", icon: FiShield },
        ],
    },
    {
        group: "Databases",
        items: [
            { name: "SQL Server", icon: FiDatabase }, { name: "MySQL", icon: SiMysql },
            { name: "Stored Procedures", icon: FiDatabase }, { name: "Query Optimization", icon: FiClock },
        ],
    },
    {
        group: "Tools & ML",
        items: [
            { name: "Git", icon: SiGit }, { name: "GitHub", icon: SiGithub }, { name: "CI/CD", icon: SiGithubactions },
            { name: "TensorFlow", icon: SiTensorflow }, { name: "PyTorch", icon: SiPytorch }, { name: "LSTM", icon: FiCpu },
        ],
    },
]

const education = [
    {
        degree: "M.Tech, Computer Science & Engineering",
        spec: "Specialization: Data Science",
        school: "Nirma University Institute of Technology",
        place: "Ahmedabad, Gujarat",
        year: "2025",
        score: "8.15 / 10",
    },
    {
        degree: "B.E., Computer Engineering",
        spec: "",
        school: "Hansaba College of Engineering and Technology",
        place: "Siddhpur, Gujarat",
        year: "2023",
        score: "8.23 / 10",
    },
]

const nav = [
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
]

/* Code shown in the hero window: [text, colour class] */
const code = [
    [["[ApiController]", "c-attr"]],
    [["[Route(", "c-attr"], ["\"api/orders\"", "c-str"], [")]", "c-attr"]],
    [["public class ", "c-key"], ["OrdersController", "c-type"], [" : ", "c-plain"], ["ControllerBase", "c-type"]],
    [["{", "c-plain"]],
    [["    [Authorize, HttpGet(", "c-attr"], ["\"{id}/status\"", "c-str"], [")]", "c-attr"]],
    [["    public async ", "c-key"], ["Task", "c-type"], ["<", "c-plain"], ["IActionResult", "c-type"], ["> ", "c-plain"], ["GetStatus", "c-fn"], ["(", "c-plain"], ["int ", "c-key"], ["id)", "c-plain"]],
    [["    {", "c-plain"]],
    [["        var ", "c-key"], ["order = ", "c-plain"], ["await ", "c-key"], ["_orders.", "c-plain"], ["SyncStatusAsync", "c-fn"], ["(id);", "c-plain"]],
    [["        return ", "c-key"], ["Ok", "c-fn"], ["(order);", "c-plain"]],
    [["    }", "c-plain"]],
    [["}", "c-plain"]],
]

/* ----------------------------- Helpers ----------------------------- */

function go(id) {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: "smooth" })
}

function useTyping(words) {
    const [text, setText] = useState("")
    const [i, setI] = useState(0)
    const [del, setDel] = useState(false)

    useEffect(() => {
        const word = words[i % words.length]
        let t
        if (!del && text === word) t = setTimeout(() => setDel(true), 1600)
        else if (del && text === "") {
            setDel(false)
            setI(i + 1)
        } else {
            t = setTimeout(() => {
                setText(del ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1))
            }, del ? 35 : 70)
        }
        return () => clearTimeout(t)
    }, [text, del, i, words])

    return text
}

function useReveal() {
    useEffect(() => {
        const els = document.querySelectorAll(".reveal")
        if (!("IntersectionObserver" in window)) {
            els.forEach((e) => e.classList.add("in"))
            return
        }
        const io = new IntersectionObserver(
            (entries) => entries.forEach((e) => {
                if (e.isIntersecting) {
                    const el = e.target
                    el.classList.add("in")
                    io.unobserve(el)
                    setTimeout(() => { el.style.transitionDelay = "0ms" }, 900)
                }
            }),
            { threshold: 0.12 }
        )
        els.forEach((e) => io.observe(e))
        return () => io.disconnect()
    }, [])
}

function useActiveSection() {
    const [active, setActive] = useState("")
    const [scrolled, setScrolled] = useState(false)
    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 20)
            let current = ""
            nav.forEach((n) => {
                const el = document.getElementById(n.id)
                if (el && el.getBoundingClientRect().top < window.innerHeight * 0.35) current = n.id
            })
            setActive(current)
        }
        onScroll()
        window.addEventListener("scroll", onScroll, { passive: true })
        return () => window.removeEventListener("scroll", onScroll)
    }, [])
    return { active, scrolled }
}

/* ---------------------------- Components ---------------------------- */

function Tag({ children }) {
    return <span className="tag">{children}</span>
}

function SectionHead({ index, kicker, title, text }) {
    return (
        <div className="reveal mb-12 max-w-2xl">
            <div className="kicker">
                <span className="text-gradient">{index}</span> / {kicker}
            </div>
            <h2 className="section-title mt-3">{title}</h2>
            {text && <p className="muted mt-4 text-lg">{text}</p>}
        </div>
    )
}

/* ------------------------------- Page ------------------------------- */

export default function Home() {
    const [open, setOpen] = useState(false)
    const typed = useTyping(roles)
    const { active, scrolled } = useActiveSection()
    useReveal()

    return (
        <div className="page">
            <Head>
                <title>Mauliksinh Parmar · Backend Developer</title>
                <meta name="description" content="Backend developer with 2+ years of experience building secure, high-performance REST APIs in ASP.NET Core and SQL Server." />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <meta name="theme-color" content="#070a13" />
                <link rel="icon" href="/favicon.ico" />
            </Head>

            {/* Background layers */}
            <div className="bg-grid" aria-hidden="true" />
            <div className="orb orb-a" aria-hidden="true" />
            <div className="orb orb-b" aria-hidden="true" />
            <div className="orb orb-c" aria-hidden="true" />

            {/* Navbar */}
            <header className="fixed top-0 inset-x-0 z-50 px-4 pt-4">
                <nav className={`glass nav max-w-6xl mx-auto flex items-center justify-between px-4 md:px-6 py-3 ${scrolled ? "nav-scrolled" : ""}`}>
                    <button onClick={() => go("home")} className="flex items-center gap-3" aria-label="Back to top">
                        <span className="logo">MP</span>
                        <span className="hidden sm:block font-semibold text-white">Mauliksinh Parmar</span>
                    </button>

                    <div className="hidden lg:flex items-center gap-1">
                        {nav.map((n) => (
                            <button key={n.id} onClick={() => go(n.id)} className={`nav-link ${active === n.id ? "active" : ""}`}>
                                {n.label}
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center gap-2">
                        <a href={links.resume} target="_blank" rel="noreferrer" className="btn btn-primary hidden sm:inline-flex">
                            Resume <AiOutlineDownload />
                        </a>
                        <button className="lg:hidden menu-btn" onClick={() => setOpen(!open)} aria-label="Open menu">
                            {open ? "✕" : "☰"}
                        </button>
                    </div>
                </nav>

                {open && (
                    <div className="glass lg:hidden max-w-6xl mx-auto mt-2 p-3 flex flex-col">
                        {nav.map((n) => (
                            <button key={n.id} onClick={() => { go(n.id); setOpen(false) }} className="mobile-link">
                                {n.label}
                            </button>
                        ))}
                        <a href={links.resume} target="_blank" rel="noreferrer" className="btn btn-primary mt-2 justify-center sm:hidden">
                            Download Resume <AiOutlineDownload />
                        </a>
                    </div>
                )}
            </header>

            <main className="relative z-10">
                {/* ------------------------------ Hero ------------------------------ */}
                <section id="home" className="container-x min-h-screen flex items-center pt-28 pb-16">
                    <div className="grid lg:grid-cols-2 gap-14 items-center w-full">
                        <div className="reveal">
                            <div className="status">
                                <span className="dot" /> Open to new opportunities
                            </div>
                            <p className="mono muted mt-8">Hi, I&apos;m</p>
                            <h1 className="hero-name mt-2">Mauliksinh Parmar</h1>
                            <h2 className="hero-role mt-3">
                                <span className="text-gradient">Backend Developer</span>
                            </h2>
                            <div className="mono typed mt-4">
                                <span className="muted">&gt; </span>{typed}<span className="caret" />
                            </div>
                            <p className="muted text-lg mt-6 max-w-xl leading-relaxed">
                                I build secure, high-performance REST APIs with ASP.NET Core and SQL Server.
                                2+ years of experience, with an M.Tech in Data Science.
                            </p>

                            <div className="flex flex-wrap gap-3 mt-8">
                                <button onClick={() => go("experience")} className="btn btn-primary btn-lg">
                                    View my work <AiOutlineArrowRight />
                                </button>
                                <a href={links.resume} target="_blank" rel="noreferrer" className="btn btn-glass btn-lg">
                                    Download CV <AiOutlineDownload />
                                </a>
                            </div>

                            <div className="flex gap-3 mt-8">
                                <a href={links.github} target="_blank" rel="noreferrer" className="icon-btn glass" aria-label="GitHub"><AiFillGithub /></a>
                                <a href={links.linkedin} target="_blank" rel="noreferrer" className="icon-btn glass" aria-label="LinkedIn"><AiFillLinkedin /></a>
                                <a href={links.leetcode} target="_blank" rel="noreferrer" className="icon-btn glass" aria-label="LeetCode"><SiLeetcode /></a>
                                <a href={`mailto:${links.email}`} className="icon-btn glass" aria-label="Email"><AiOutlineMail /></a>
                            </div>
                        </div>

                        {/* Code window */}
                        <div className="reveal relative hidden md:block" style={{ transitionDelay: "120ms" }}>
                            <div className="glass glass-strong code-window">
                                <div className="code-bar">
                                    <span className="w-dot" style={{ background: "#ff5f57" }} />
                                    <span className="w-dot" style={{ background: "#febc2e" }} />
                                    <span className="w-dot" style={{ background: "#28c840" }} />
                                    <span className="mono muted text-xs ml-3">OrdersController.cs</span>
                                </div>
                                <pre className="code mono">
                                    {code.map((line, li) => (
                                        <div key={li} className="code-line">
                                            <span className="ln">{li + 1}</span>
                                            <span>{line.map(([t, c], ti) => <span key={ti} className={c}>{t}</span>)}</span>
                                        </div>
                                    ))}
                                </pre>
                            </div>
                            <div className="glass float-badge badge-1">
                                <FiShield className="text-gradient-icon" />
                                <div>
                                    <div className="text-white font-semibold text-sm">JWT + OTP</div>
                                    <div className="muted text-xs">Secure auth</div>
                                </div>
                            </div>
                            <div className="glass float-badge badge-2">
                                <FiDatabase className="text-gradient-icon" />
                                <div>
                                    <div className="text-white font-semibold text-sm">SQL Server</div>
                                    <div className="muted text-xs">Query tuning</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ------------------------------ Stats ------------------------------ */}
                <section className="container-x pb-8">
                    <div className="glass stats reveal grid grid-cols-2 md:grid-cols-4">
                        {stats.map((s) => (
                            <div key={s.label} className="stat">
                                <div className="stat-value text-gradient">{s.value}</div>
                                <div className="muted text-sm mt-1">{s.label}</div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ------------------------------ About ------------------------------ */}
                <section id="about" className="container-x section">
                    <SectionHead index="01" kicker="About" title="Backend engineer who cares about speed and security" />
                    <div className="grid lg:grid-cols-5 gap-6">
                        <div className="glass card reveal lg:col-span-2">
                            <p className="text-gray-200 text-lg leading-relaxed">
                                I&apos;m a backend developer with 2+ years of experience in ASP.NET Core and SQL Server.
                            </p>
                            <p className="muted mt-4 leading-relaxed">
                                My day-to-day work is building REST APIs, securing them with JWT and encryption,
                                and making the database fast. I also hold an M.Tech in Data Science and have
                                hands-on experience with machine learning.
                            </p>
                            <div className="flex flex-col gap-3 mt-6 text-sm">
                                <div className="flex items-center gap-3 text-gray-300"><FiMapPin className="text-gradient-icon" /> Ahmedabad, Gujarat, India</div>
                                <div className="flex items-center gap-3 text-gray-300"><AiOutlineMail className="text-gradient-icon" /> {links.email}</div>
                            </div>
                        </div>
                        <div className="lg:col-span-3 grid sm:grid-cols-2 gap-6">
                            {focus.map((f, i) => (
                                <div key={f.title} className="glass card card-hover reveal" style={{ transitionDelay: `${i * 70}ms` }}>
                                    <div className="icon-box"><f.icon /></div>
                                    <h3 className="text-white font-semibold text-lg mt-4">{f.title}</h3>
                                    <p className="muted mt-2">{f.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* --------------------------- Experience --------------------------- */}
                <section id="experience" className="container-x section">
                    <SectionHead index="02" kicker="Experience" title="Where I've worked" />
                    <div className="timeline">
                        {experience.map((job) => (
                            <div key={job.company} className="timeline-item reveal">
                                <span className={`timeline-dot ${job.current ? "current" : ""}`} />
                                <div className="glass card card-hover">
                                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                                        <div>
                                            <h3 className="text-white text-xl md:text-2xl font-semibold">{job.role}</h3>
                                            <div className="text-gradient font-medium mt-1">{job.company}</div>
                                        </div>
                                        <div className="flex flex-wrap gap-2 md:justify-end">
                                            <span className="meta"><FiCalendar /> {job.period}</span>
                                            <span className="meta"><FiMapPin /> {job.place}</span>
                                        </div>
                                    </div>
                                    <ul className="mt-5 flex flex-col gap-3">
                                        {job.points.map((p, i) => (
                                            <li key={i} className="bullet text-gray-300">{p}</li>
                                        ))}
                                    </ul>
                                    <div className="flex flex-wrap gap-2 mt-6">
                                        {job.tags.map((t) => <Tag key={t}>{t}</Tag>)}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ---------------------------- Projects ---------------------------- */}
                <section id="projects" className="container-x section">
                    <SectionHead index="03" kicker="Projects" title="Selected work" />
                    <div className="grid md:grid-cols-2 gap-6">
                        {projects.map((p, i) => (
                            <div key={p.title} className="glass card card-hover project reveal flex flex-col" style={{ transitionDelay: `${i * 80}ms` }}>
                                <div className="flex items-center justify-between">
                                    <div className="icon-box"><p.icon /></div>
                                    <span className="tag">{p.status}</span>
                                </div>
                                <h3 className="text-white text-2xl font-semibold mt-6">{p.title}</h3>
                                <p className="muted mt-3">{p.text}</p>
                                <ul className="mt-5 flex flex-col gap-2 flex-1">
                                    {p.points.map((pt, j) => <li key={j} className="bullet text-gray-300">{pt}</li>)}
                                </ul>
                                <div className="flex flex-wrap gap-2 mt-6">
                                    {p.tags.map((t) => <Tag key={t}>{t}</Tag>)}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ----------------------------- Skills ----------------------------- */}
                <section id="skills" className="container-x section">
                    <SectionHead index="04" kicker="Skills" title="Tools I work with" />
                    <div className="grid md:grid-cols-2 gap-6">
                        {skills.map((s, i) => (
                            <div key={s.group} className="glass card reveal" style={{ transitionDelay: `${i * 70}ms` }}>
                                <h3 className="mono text-sm uppercase tracking-widest muted">{s.group}</h3>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-5">
                                    {s.items.map((it) => (
                                        <div key={it.name} className="skill">
                                            <it.icon className="skill-icon" />
                                            <span>{it.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                        <div className="glass card reveal md:col-span-2 flex flex-wrap items-center gap-3">
                            <span className="mono text-sm uppercase tracking-widest muted mr-2">Core concepts</span>
                            <Tag>Object-Oriented Programming</Tag>
                            <Tag>Data Structures & Algorithms</Tag>
                        </div>
                    </div>
                </section>

                {/* ---------------------------- Education ---------------------------- */}
                <section id="education" className="container-x section">
                    <SectionHead index="05" kicker="Education" title="Academic background" />
                    <div className="grid md:grid-cols-2 gap-6">
                        {education.map((e, i) => (
                            <div key={e.degree} className="glass card card-hover reveal" style={{ transitionDelay: `${i * 80}ms` }}>
                                <div className="flex items-center justify-between">
                                    <span className="meta"><FiCalendar /> {e.year}</span>
                                    <span className="cgpa">CGPA <b>{e.score}</b></span>
                                </div>
                                <h3 className="text-white text-xl font-semibold mt-5">{e.degree}</h3>
                                {e.spec && <div className="text-gradient font-medium mt-1">{e.spec}</div>}
                                <div className="text-gray-300 mt-3">{e.school}</div>
                                <div className="muted text-sm mt-1">{e.place}</div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ----------------------------- Contact ----------------------------- */}
                <section id="contact" className="container-x section">
                    <div className="glass glass-strong contact reveal">
                        <div className="grid lg:grid-cols-2 gap-10 items-center">
                            <div>
                                <div className="kicker"><span className="text-gradient">06</span> / Contact</div>
                                <h2 className="section-title mt-3">Let&apos;s build something reliable together</h2>
                                <p className="muted text-lg mt-4">
                                    I&apos;m open to backend roles and interesting projects. The fastest way to reach me is email.
                                </p>
                                <div className="flex flex-wrap gap-3 mt-8">
                                    <a href={`mailto:${links.email}`} className="btn btn-primary btn-lg">
                                        Send an email <AiOutlineArrowRight />
                                    </a>
                                    <a href={links.resume} target="_blank" rel="noreferrer" className="btn btn-glass btn-lg">
                                        Download CV <AiOutlineDownload />
                                    </a>
                                </div>
                            </div>
                            <div className="flex flex-col gap-3">
                                {[
                                    { icon: AiOutlineMail, label: "Email", value: links.email, href: `mailto:${links.email}` },
                                    { icon: AiOutlinePhone, label: "Phone", value: links.phoneText, href: `tel:${links.phone}` },
                                    { icon: AiFillLinkedin, label: "LinkedIn", value: "mauliksinh-parmar", href: links.linkedin },
                                    { icon: AiFillGithub, label: "GitHub", value: "maulikparamar", href: links.github },
                                    { icon: SiLeetcode, label: "LeetCode", value: "maulikparmar", href: links.leetcode },
                                ].map((c) => (
                                    <a key={c.label} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="contact-row">
                                        <span className="icon-box small"><c.icon /></span>
                                        <span className="flex-1 min-w-0">
                                            <span className="block muted text-xs mono uppercase tracking-wider">{c.label}</span>
                                            <span className="block text-white truncate">{c.value}</span>
                                        </span>
                                        <AiOutlineArrowRight className="arrow" />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="relative z-10 container-x pb-10">
                <div className="footer">
                    <span>© {new Date().getFullYear()} Mauliksinh Parmar</span>
                    <span className="mono">Built with Next.js</span>
                </div>
            </footer>
        </div>
    )
}
