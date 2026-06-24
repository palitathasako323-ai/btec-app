export default function Home() {
  return (
    <div className="home-page">
      <header className="site-header">
        <div className="brand-group">
          <p className="brand">BTEC Repair</p>
          <p className="brand-sub">รับซ่อมอุปกรณ์ไอทีออนไลน์</p>
        </div>
        <nav className="nav-links" aria-label="เมนูหน้าเว็บ">
          <a href="#services">บริการ</a>
          <a href="#process">ขั้นตอน</a>
          <a href="#profile">ผู้พัฒนา</a>
          <a href="#request">ติดต่อ</a>
        </nav>
      </header>

      <main className="hero-section">
        <div className="hero-copy">
          <span className="eyebrow">บริการรับซ่อมอุปกรณ์ไอทีออนไลน์</span>
          <h1>ซ่อมไว มั่นใจ ปลอดภัย พร้อมบริการถึงหน้าบ้าน</h1>
          <p>
            ทีมช่างมืออาชีพรับซ่อมคอมพิวเตอร์ โน้ตบุ๊ก มือถือ และอุปกรณ์เครือข่าย
            ให้คำปรึกษาออนไลน์ ติดตามสถานะงานได้ง่าย และรับบริการได้ทุกที่
          </p>
          <div className="hero-meta">
            <div>ติดตามสถานะงานออนไลน์</div>
            <div>ประเมินราคาไว</div>
            <div>รับประกันงานซ่อม</div>
          </div>
          <div className="hero-actions">
            <a className="btn-primary" href="#request">
              ขอรับบริการ
            </a>
            <a className="btn-secondary" href="#services">
              ดูบริการของเรา
            </a>
          </div>
        </div>
        <section className="hero-card" aria-label="จองคิวซ่อมออนไลน์">
          <div>
            <h2>จองคิวซ่อมออนไลน์</h2>
            <p>กรอกข้อมูลง่าย ๆ และเจ้าหน้าที่จะติดต่อกลับภายใน 30 นาที</p>
          </div>
          <ul>
            <li>ตรวจเช็คอาการฟรี</li>
            <li>ประเมินค่าใช้จ่ายทันที</li>
            <li>รับเครื่องถึงที่ / ส่งซ่อมเองได้</li>
          </ul>
        </section>
      </main>

      <section className="features-section" id="services">
        <div className="section-header">
          <p className="section-label">บริการของเรา</p>
          <h2>ซ่อมได้ครบทุกอุปกรณ์ IT</h2>
        </div>
        <div className="features-grid">
          <article className="feature-card">
            <h3>โน้ตบุ๊ก & คอมพิวเตอร์</h3>
            <p>ซ่อมฮาร์ดแวร์ ระบบปฏิบัติการ และติดตั้งซอฟต์แวร์ให้พร้อมใช้งาน</p>
          </article>
          <article className="feature-card">
            <h3>มือถือ & แท็บเล็ต</h3>
            <p>แก้ปัญหาหน้าจอค้าง กล้องไม่ทำงาน แบตหมดเร็ว และข้อมูลปลอดภัย</p>
          </article>
          <article className="feature-card">
            <h3>เครือข่าย & Wi-Fi</h3>
            <p>จัดการติดตั้งเราเตอร์ ตั้งค่าเน็ตบ้าน และแก้ปัญหาสัญญาณหลุด</p>
          </article>
        </div>
      </section>

      <section className="process-section" id="process">
        <div className="section-header">
          <p className="section-label">ขั้นตอนง่าย ๆ</p>
          <h2>สั่งงานซ่อมภายใน 3 ขั้นตอน</h2>
        </div>
        <div className="process-list">
          <div className="process-item">
            <span className="process-step">1</span>
            <div>
              <h3>แจ้งปัญหา</h3>
              <p>กรอกแบบฟอร์มหรือโทรหาเราเพื่อระบุอาการเครื่อง</p>
            </div>
          </div>
          <div className="process-item">
            <span className="process-step">2</span>
            <div>
              <h3>นัดรับเครื่อง</h3>
              <p>เลือกบริการรับถึงที่ หรือเข้าศูนย์รับส่งอุปกรณ์</p>
            </div>
          </div>
          <div className="process-item">
            <span className="process-step">3</span>
            <div>
              <h3>รับเครื่องพร้อมใช้งาน</h3>
              <p>ชำระเงินหลังรับเครื่อง และรับประกันงานซ่อม</p>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-section" id="request">
        <div>
          <p className="section-label">เริ่มใช้งาน</p>
          <h2>พร้อมให้บริการทันที</h2>
          <p>
            หากต้องการสอบถามหรือส่งข้อมูลการซ่อม คลิกปุ่มขอรับบริการและเจ้าหน้าที่จะติดต่อกลับเร็วที่สุด
          </p>
        </div>
        <div className="contact-actions">
          <a className="btn-primary" href="tel:020000000">
            โทรหาเรา
          </a>
          <a className="btn-secondary" href="mailto:support@btec-app.com">
            ส่งข้อความ
          </a>
        </div>
      </section>

      <section className="profile-section" id="profile">
        <div className="section-header">
          <p className="section-label">ประวัติผู้พัฒนา</p>
          <h2>ปาลิตา ทาสะโก</h2>
        </div>
        <div className="profile-card">
          <div className="profile-meta">
            <span className="profile-name">ปาลิตา ทาสะโก</span>
            <span className="profile-degree">ปวส.1</span>
          </div>
          <p>
            นักพัฒนาเว็บสาย IT repair ที่เชี่ยวชาญ Next.js, JavaScript และเทคโนโลยีโปรแกรมมิ่ง
            พร้อมทักษะการซ่อมอุปกรณ์ไอทีครบวงจร ทั้งคอมพิวเตอร์ โน้ตบุ๊ก มือถือ และระบบเครือข่าย
          </p>
          <ul>
            <li>เชี่ยวชาญ Next.js และ JavaScript</li>
            <li>เขียนเว็บสมัยใหม่ด้วยเทคโนโลยี Web development</li>
            <li>ซ่อมได้ทุกอย่าง ทั้งฮาร์ดแวร์และซอฟต์แวร์</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
