import { useState } from "react";
import { ReviewForm, ReportPanel, STORAGE_KEY } from "@/components/BooApp";
import styles from "@/styles/Home.module.css";

const SERVICES = [
  { icon: "📸", title: "Ảnh chất lượng cao", desc: "Máy ảnh hiện đại, đèn studio chuyên nghiệp cho ảnh sắc nét, rực rỡ" },
  { icon: "🖼️", title: "Nhiều khung hình", desc: "Hàng chục mẫu khung đa dạng từ cute, vintage đến sang trọng" },
  { icon: "🌸", title: "Background xinh xắn", desc: "Nhiều phông nền đẹp mắt, thay đổi theo mùa và xu hướng" },
  { icon: "🎀", title: "Phụ kiện đa dạng", desc: "Props & phụ kiện phong phú giúp bộ ảnh thêm sinh động, cá tính" },
];

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");
  const [showReport, setShowReport] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [adminClicks, setAdminClicks] = useState(0);

  const handleReview = (r) => {
    setReviews(prev => [...prev, r]);
  };

  const handleLogoClick = () => {
    const next = adminClicks + 1;
    setAdminClicks(next);
    if (next >= 5) { 
      setShowReport(true); 
      setAdminClicks(0); 
    }
  };

  const scrollTo = (id) => {
    setActiveSection(id);
    if (typeof window !== "undefined") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className={styles.container}>
      {/* NAV */}
      <nav className={styles.nav}>
        <div className={styles.navContent}>
          <div className={styles.logo} onClick={handleLogoClick}>
            <div className={styles.logoBadge}>📷</div>
            <span className={styles.logoText}>BOO CAPTURE</span>
            <span className={styles.logoSub}>PHOTOBOOTH</span>
          </div>
          <div className={styles.navLinks}>
            {[["home","Trang chủ"],["services","Dịch vụ"],["offers","Ưu đãi"],["review","Đánh giá"],["contact","Liên hệ"]].map(([id, label]) => (
              <button 
                key={id} 
                onClick={() => scrollTo(id)}
                className={`${styles.navButton} ${activeSection === id ? styles.navButtonActive : ""}`}>
                {label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.heroTag}>✦ THIỆP MỜI KHAI TRƯƠNG ✦</div>
          <h1 className={styles.heroTitle}>
            <span className={styles.heroTitleGradient}>BOO</span>
            <span> CAPTURE</span>
          </h1>
          <p className={styles.heroSubtitle}>PHOTOBOOTH</p>
          <p className={styles.heroDescription}>
            Trân trọng kính mời <strong>Quý khách</strong> đến tham dự lễ khai trương.<br />
            Sự hiện diện của Quý khách là niềm vinh hạnh lớn đối với chúng tôi.
          </p>
          <div className={styles.heroInfo}>
            <div className={styles.infoCard}>
              <div className={styles.infoIcon}>📅</div>
              <div className={styles.infoValue}>24/05/2026</div>
              <div className={styles.infoLabel}>9:00 AM</div>
            </div>
            <div className={styles.infoCard}>
              <div className={styles.infoIcon}>📍</div>
              <div className={styles.infoValue}>Dốc Kênh Vàng</div>
              <div className={styles.infoLabel}>Trung Kênh – Bắc Ninh</div>
            </div>
          </div>
          <div className={styles.heroCTA}>
            <button onClick={() => scrollTo("review")} className={`${styles.button} ${styles.buttonPrimary}`}>
              💖 Đánh giá ngay
            </button>
            <button onClick={() => scrollTo("offers")} className={`${styles.button} ${styles.buttonSecondary}`}>
              🎀 Xem ưu đãi
            </button>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className={styles.services}>
        <div className={styles.sectionHeader}>
          <div className={styles.sectionTag}>TRẢI NGHIỆM</div>
          <h2 className={styles.sectionTitle}>Photobooth cùng Boo Capture</h2>
        </div>
        <div className={styles.servicesGrid}>
          {SERVICES.map(s => (
            <div key={s.title} className={styles.serviceCard}>
              <div className={styles.serviceIcon}>{s.icon}</div>
              <h3 className={styles.serviceTitle}>{s.title}</h3>
              <p className={styles.serviceDesc}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* OFFERS */}
      <section id="offers" className={styles.offers}>
        <div className={styles.offersContainer}>
          <div className={styles.sectionHeader}>
            <div className={styles.sectionTag}>ƯU ĐÃI ĐẶC BIỆT</div>
            <h2 className={styles.sectionTitle}>Ưu đãi khai trương</h2>
          </div>
          <div className={styles.offersGrid}>
            <div className={styles.offerCard}>
              <div className={styles.offerTop} />
              <div className={styles.offerIcon}>🎟️</div>
              <div className={styles.offerTag}>VOUCHER GIẢM</div>
              <div className={styles.offerAmount}>20K</div>
              <div className={styles.offerBadge}>♥ MỖI LƯỢT CHỤP ♥</div>
              <div className={styles.offerDetails}>
                <p>♥ Áp dụng trong ngày 24/05/2026</p>
                <p>♥ Không kết hợp khuyến mãi khác</p>
                <p>♥ Không quy đổi ra tiền mặt</p>
              </div>
            </div>
            <div className={`${styles.offerCard} ${styles.offerCardBirthday}`}>
              <div className={styles.offerTopBirthday} />
              <div className={styles.offerIcon}>🎂</div>
              <div className={styles.offerTagBirthday}>ƯU ĐÃI SINH NHẬT</div>
              <div className={styles.offerAmountBirthday}>Giảm đặc biệt cho khách sinh nhật!</div>
              <div className={styles.offerDetails}>
                <p>🎂 Áp dụng cho ngày sinh nhật thực tế</p>
                <p>🪪 Kiểm tra CCCD để xác nhận</p>
                <p>✨ Áp dụng cho cả khách lần đầu</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REVIEW */}
      <section id="review" className={styles.review}>
        <div className={styles.reviewContainer}>
          <div className={styles.sectionHeader}>
            <div className={styles.sectionTag}>SAU KHI TRẢI NGHIỆM</div>
            <h2 className={styles.sectionTitle}>Đánh giá dịch vụ</h2>
            <p className={styles.sectionSubtitle}>Ý kiến của bạn giúp chúng tôi phục vụ tốt hơn mỗi ngày 💖</p>
          </div>
          <div className={styles.reviewForm}>
            <ReviewForm onSubmit={handleReview} />
          </div>
          {reviews.length > 0 && (
            <p className={styles.reviewStats}>
              💬 Đã có <strong>{reviews.length}</strong> lượt đánh giá · Điểm TB: <strong>{(reviews.reduce((s, r) => s + parseFloat(r.avg), 0) / reviews.length).toFixed(1)}</strong>/10
            </p>
          )}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className={styles.contact}>
        <div className={styles.contactContainer}>
          <h2 className={styles.sectionTitle}>Liên hệ với chúng tôi</h2>
          <div className={styles.contactInfo}>
            <a href="tel:0852727868" className={styles.contactLink}>
              📞 0852727868
            </a>
            <div className={styles.contactAddress}>
              <div className={styles.addressIcon}>📍</div>
              <div className={styles.addressName}>Dốc Kênh Vàng</div>
              <div>Trung Kênh – Bắc Ninh</div>
            </div>
          </div>
          <div className={styles.socialLinks}>
            {["Facebook", "Instagram", "TikTok"].map(s => (
              <span key={s} className={styles.socialBadge}>{s}</span>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <p>© 2026 BOO CAPTURE Photobooth · Dốc Kênh Vàng, Trung Kênh – Bắc Ninh</p>
        <p className={styles.footerSmall}>Click logo 5 lần để truy cập báo cáo quản lý</p>
      </footer>

      {showReport && <ReportPanel onClose={() => setShowReport(false)} />}
    </div>
  );
}
