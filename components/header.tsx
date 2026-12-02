"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, GraduationCap, ChevronDown } from "lucide-react";
const links = [["હોમ","/"],["નવી ભરતી","/jobs"],["અભ્યાસ સામગ્રી","/study"],["મોક ટેસ્ટ","/mock-test"],["જૂનાં પેપર","/papers"],["Current Affairs","/current-affairs"]];
export default function Header() {
 const [open,setOpen] = useState(false);
 return <header className="site-header"><div className="container nav-wrap"><Link href="/" className="brand"><span className="brand-mark"><GraduationCap size={24}/></span><span><b>Gujarat Exam Hub</b><small>તમારી સફળતાની તૈયારી</small></span></Link><nav className={open?"nav-links open":"nav-links"}>{links.map(([t,h])=><Link key={h} href={h} onClick={()=>setOpen(false)}>{t}</Link>)}</nav><Link href="/mock-test" className="nav-cta">મફત ટેસ્ટ આપો <span>↗</span></Link><button className="menu-btn" onClick={()=>setOpen(!open)} aria-label="Menu">{open?<X/>:<Menu/>}</button></div></header>;
}
