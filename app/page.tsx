import Booking from "@/components/Booking";

const services = [
  { name: "תספורת גברים", text: "התאמה אישית למבנה הפנים ולסגנון שלך", price: 70, time: 30 },
  { name: "תספורת + זקן", text: "לוק מלא, קווים מדויקים וגימור מוקפד", price: 90, time: 45 },
  { name: "תספורת ילדים", text: "חוויה רגועה וסבלנית לילדים", price: 60, time: 30 },
  { name: "עיצוב זקן", text: "עיצוב, דירוג וקווים חדים", price: 40, time: 20 },
];

export default function Home() {
  return <main>
    <header className="topbar">
      <a href="#home" className="brand" aria-label="FAYGEN BARBER דף הבית"><b>FAYGEN</b><span>BARBER</span></a>
      <nav aria-label="ניווט ראשי"><a href="#services">שירותים</a><a href="#about">על המספרה</a><a href="#gallery">גלריה</a><a href="#contact">צור קשר</a></nav>
      <a className="button small" href="#booking">קביעת תור</a>
    </header>

    <section className="hero" id="home">
      <div className="hero-grain" />
      <div className="hero-content"><p className="eyebrow">BARBER SHOP · BE'ER YAAKOV</p><h1>הסטייל שלך.<br/><em>החתימה שלנו.</em></h1><p>תספורת מדויקת, אווירה טובה ויחס אישי — מהכניסה ועד הפרט האחרון.</p><div className="actions"><a className="button" href="#booking">קבע תור עכשיו</a><a className="text-link" href="https://wa.me/972522083902">דברו איתנו ב־WhatsApp ←</a></div></div>
      <div className="hero-card"><span>WHERE STYLE</span><strong>BEGINS.</strong><i>✦</i></div>
      <div className="scroll-note">גלו את FAYGEN <span>↓</span></div>
    </section>

    <section className="marquee" aria-label="ערכי המותג"><span>PRECISION</span><i>✦</i><span>STYLE</span><i>✦</i><span>CONFIDENCE</span><i>✦</i><span>FAYGEN</span></section>

    <section className="section" id="services"><div className="section-title"><p className="eyebrow">השירותים שלנו</p><h2>כל מה שצריך<br/>כדי לצאת <em>בדיוק.</em></h2></div><div className="services">{services.map((s,i)=><article key={s.name}><span>0{i+1}</span><div><h3>{s.name}</h3><p>{s.text}</p></div><div className="price"><b>₪{s.price}</b><small>{s.time} דקות</small></div><a href="#booking" aria-label={`קביעת ${s.name}`}>←</a></article>)}</div></section>

    <section className="about" id="about"><div className="about-art"><div className="monogram">FB</div><span>EST. 2024</span></div><div><p className="eyebrow">לא עוד תספורת</p><h2>המקום שבו דיוק<br/>פוגש <em>אופי.</em></h2><p>ב־FAYGEN BARBER אנחנו מאמינים שתספורת טובה מתחילה בהקשבה. כל לקוח מקבל זמן, מחשבה והתאמה אישית — בלי קיצורי דרך.</p><p>מהכיסא ועד המראה, כל פרט נועד לגרום לך לצאת חד, בטוח ובעיקר — אתה.</p><div className="facts"><b>יחס אישי<small>לכל לקוח</small></b><b>100%<small>דיוק בפרטים</small></b><b>פרימיום<small>חומרים ואווירה</small></b></div></div></section>

    <section className="gallery" id="gallery"><div className="section-title"><p className="eyebrow">מהכיסא שלנו</p><h2>עבודות שמדברות<br/><em>בעד עצמן.</em></h2></div><div className="gallery-grid">{[1,2,3,4,5].map(n=><div key={n} className={`cut cut-${n}`} role="img" aria-label={`עבודת תספורת ${n}`}><span>FAYGEN / 0{n}</span></div>)}</div><a className="text-link center" href="https://www.instagram.com/faygen_barber_shop">לעוד עבודות באינסטגרם ←</a></section>

    <Booking services={services}/>

    <section className="contact" id="contact"><div><p className="eyebrow">בואו לבקר</p><h2>הכיסא<br/><em>מחכה לך.</em></h2></div><div className="contact-info"><p><small>כתובת</small>הירקון 18, באר יעקב</p><p><small>טלפון</small><a href="tel:0522083902">052-208-3902</a></p><p><small>שעות פעילות</small>א׳–ה׳ 09:00–20:00<br/>ו׳ 09:00–14:00</p><div><a className="button" href="https://waze.com/ul?q=הירקון%2018%20באר%20יעקב">ניווט ב־Waze</a></div></div></section>

    <footer><div className="brand"><b>FAYGEN</b><span>BARBER</span></div><p>WHERE STYLE BEGINS.</p><div><a href="https://www.instagram.com/faygen_barber_shop">Instagram</a><a href="https://wa.me/972522083902">WhatsApp</a><a href="/admin/login">כניסת מנהל</a></div><small>© 2026 FAYGEN BARBER. כל הזכויות שמורות.</small></footer>
    <a className="whatsapp" href="https://wa.me/972522083902" aria-label="פתיחת שיחה בוואטסאפ">✆</a>
  </main>
}
