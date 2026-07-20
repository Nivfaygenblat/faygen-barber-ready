import Link from "next/link";
const links=[["/admin","לוח בקרה"],["/admin/calendar","יומן"],["/admin/appointments","תורים"],["/admin/services","שירותים"],["/admin/hours","שעות פעילות"],["/admin/gallery","גלריה"],["/admin/reviews","ביקורות"],["/admin/settings","הגדרות העסק"]];
export default function AdminSidebar(){return <aside className="sidebar"><div className="brand"><b>FAYGEN</b><span>ADMIN</span></div><nav>{links.map(([href,label])=><Link key={href} href={href}>{label}</Link>)}</nav><a href="/">← חזרה לאתר</a></aside>}
