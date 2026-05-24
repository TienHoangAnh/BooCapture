import { useState, useEffect } from "react";

const STORAGE_KEY = "boo_capture_reviews";

const NAV_LINKS = ["Trang chủ", "Dịch vụ", "Ưu đãi", "Đánh giá", "Liên hệ"];

const SERVICES = [
  { icon: "📸", title: "Ảnh chất lượng cao", desc: "Máy ảnh hiện đại, đèn studio chuyên nghiệp cho ảnh sắc nét, rực rỡ" },
  { icon: "🖼️", title: "Nhiều khung hình", desc: "Hàng chục mẫu khung đa dạng từ cute, vintage đến sang trọng" },
  { icon: "🌸", title: "Background xinh xắn", desc: "Nhiều phông nền đẹp mắt, thay đổi theo mùa và xu hướng" },
  { icon: "🎀", title: "Phụ kiện đa dạng", desc: "Props & phụ kiện phong phú giúp bộ ảnh thêm sinh động, cá tính" },
];

const CRITERIA = [
  { key: "cleanliness", label: "Vệ sinh / Sạch sẽ", icon: "✨" },
  { key: "staff", label: "Thái độ nhân viên", icon: "🤝" },
  { key: "equipment", label: "Thiết bị / Chất lượng ảnh", icon: "📷" },
  { key: "variety", label: "Đa dạng khung & phông", icon: "🖼️" },
  { key: "price", label: "Giá cả hợp lý", icon: "💰" },
  { key: "overall", label: "Trải nghiệm tổng thể", icon: "⭐" },
];

const MONTHS = ["01","02","03","04","05","06","07","08","09","10","11","12"];

function StarRating({ value, onChange }) {
  const [hover, setHover] = useState(0);
  return (
    <div style={{ display: "flex", gap: 4 }}>
      {[1,2,3,4,5,6,7,8,9,10].map(n => (
        <button
          key={n}
          onClick={() => onChange(n)}
          onMouseEnter={() => setHover(n)}
          onMouseLeave={() => setHover(0)}
          style={{
            background: "none", border: "none", cursor: "pointer", padding: "2px",
            fontSize: 22,
            color: n <= (hover || value) ? "#e91e7a" : "#ffd0e8",
            transition: "transform 0.1s, color 0.1s",
            transform: n <= (hover || value) ? "scale(1.2)" : "scale(1)",
          }}
          aria-label={`${n} điểm`}
        >★</button>
      ))}
      {value > 0 && <span style={{ marginLeft: 8, fontWeight: 700, color: "#e91e7a", fontSize: 16, alignSelf: "center" }}>{value}/10</span>}
    </div>
  );
}

function ReviewForm({ onSubmit }) {
  const today = new Date();
  const [form, setForm] = useState({ name: "", phone: "", dobDay: "", dobMonth: "", dobYear: "", comment: "" });
  const [ratings, setRatings] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [isBirthday, setIsBirthday] = useState(false);

  const checkBirthday = (day, month) => {
    if (!day || !month) return false;
    return parseInt(day) === today.getDate() && parseInt(month) === (today.getMonth() + 1);
  };

  const handleField = (k, v) => {
    const next = { ...form, [k]: v };
    setForm(next);
    if (k === "dobDay" || k === "dobMonth") {
      setIsBirthday(checkBirthday(
        k === "dobDay" ? v : form.dobDay,
        k === "dobMonth" ? v : form.dobMonth
      ));
    }
  };

  const handleSubmit = () => {
    if (!form.name.trim()) return setError("Vui lòng nhập họ tên.");
    if (!form.phone.trim() || !/^0\d{9}$/.test(form.phone.trim())) return setError("Số điện thoại không hợp lệ (10 số, bắt đầu bằng 0).");
    if (!form.dobDay || !form.dobMonth || !form.dobYear) return setError("Vui lòng nhập đầy đủ ngày sinh.");
    const missing = CRITERIA.filter(c => !ratings[c.key]);
    if (missing.length > 0) return setError(`Vui lòng đánh giá: ${missing.map(c => c.label).join(", ")}`);
    setError("");
    const avg = (Object.values(ratings).reduce((a, b) => a + b, 0) / CRITERIA.length).toFixed(1);
    const review = {
      id: Date.now(),
      ...form,
      ratings,
      avg,
      isBirthday,
      date: today.toLocaleDateString("vi-VN"),
      timestamp: today.toISOString(),
    };
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...existing, review]));
    onSubmit(review);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div style={{ textAlign: "center", padding: "2rem 1rem" }}>
        <div style={{ fontSize: 64, marginBottom: 12 }}>🎉</div>
        <h3 style={{ color: "#c0135e", fontSize: 22, marginBottom: 8 }}>Cảm ơn bạn đã đánh giá!</h3>
        {isBirthday && (
          <div style={{ background: "linear-gradient(135deg, #fde8f3, #ffd6e8)", border: "2px solid #f9a8d4", borderRadius: 16, padding: "1rem", margin: "1rem 0" }}>
            <div style={{ fontSize: 32 }}>🎂</div>
            <p style={{ color: "#c0135e", fontWeight: 700, fontSize: 16, margin: 0 }}>Chúc mừng sinh nhật! 🥳</p>
            <p style={{ color: "#9b1357", fontSize: 14, margin: "4px 0 0" }}>Hôm nay là sinh nhật của bạn — bạn được áp dụng <strong>ưu đãi sinh nhật</strong> khi chụp hôm nay!</p>
          </div>
        )}
        <p style={{ color: "#666", fontSize: 14 }}>Đánh giá của bạn giúp chúng tôi cải thiện dịch vụ ngày càng tốt hơn 💖</p>
        <button onClick={() => { setSubmitted(false); setForm({ name:"",phone:"",dobDay:"",dobMonth:"",dobYear:"",comment:"" }); setRatings({}); setIsBirthday(false); }}
          style={{ marginTop: 12, background: "linear-gradient(135deg,#f472b6,#ec4899)", color: "#fff", border: "none", borderRadius: 50, padding: "10px 28px", fontWeight: 700, cursor: "pointer", fontSize: 15 }}>
          Đánh giá thêm
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 620, margin: "0 auto" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
        <div style={{ gridColumn: "1 / -1" }}>
          <label style={lbl}>Họ và tên *</label>
          <input style={inp} placeholder="Nguyễn Văn A" value={form.name} onChange={e => handleField("name", e.target.value)} />
        </div>
        <div>
          <label style={lbl}>Số điện thoại *</label>
          <input style={inp} placeholder="0912345678" value={form.phone} onChange={e => handleField("phone", e.target.value)} />
        </div>
        <div>
          <label style={lbl}>Ngày sinh * {isBirthday && <span style={{ color: "#e91e7a", fontSize: 12 }}>🎂 Hôm nay là sinh nhật!</span>}</label>
          <div style={{ display: "flex", gap: 6 }}>
            <input style={{ ...inp, width: 54 }} placeholder="DD" maxLength={2} value={form.dobDay} onChange={e => handleField("dobDay", e.target.value)} />
            <select style={{ ...inp, flex: 1 }} value={form.dobMonth} onChange={e => handleField("dobMonth", e.target.value)}>
              <option value="">Tháng</option>
              {MONTHS.map(m => <option key={m} value={m}>Tháng {m}</option>)}
            </select>
            <input style={{ ...inp, width: 64 }} placeholder="YYYY" maxLength={4} value={form.dobYear} onChange={e => handleField("dobYear", e.target.value)} />
          </div>
        </div>
      </div>

      <div style={{ marginBottom: 20 }}>
        <p style={{ fontWeight: 700, color: "#c0135e", marginBottom: 12, fontSize: 15 }}>⭐ Đánh giá chất lượng dịch vụ (thang điểm 10)</p>
        {CRITERIA.map(c => (
          <div key={c.key} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14, flexWrap: "wrap" }}>
            <span style={{ minWidth: 220, fontSize: 14, color: "#333" }}>{c.icon} {c.label}</span>
            <StarRating value={ratings[c.key] || 0} onChange={v => setRatings(r => ({ ...r, [c.key]: v }))} />
          </div>
        ))}
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={lbl}>Nhận xét và đóng góp ý kiến (tuỳ chọn)</label>
        <textarea style={{ ...inp, height: 80, resize: "vertical" }} placeholder="Chia sẻ trải nghiệm của bạn..." value={form.comment} onChange={e => handleField("comment", e.target.value)} />
      </div>

      {error && <p style={{ color: "#e91e7a", fontSize: 13, marginBottom: 10, background: "#fff0f7", padding: "8px 12px", borderRadius: 8 }}>⚠️ {error}</p>}

      <button onClick={handleSubmit}
        style={{ width: "100%", background: "linear-gradient(135deg,#f472b6,#ec4899)", color: "#fff", border: "none", borderRadius: 50, padding: "14px", fontWeight: 800, fontSize: 16, cursor: "pointer", letterSpacing: 1, boxShadow: "0 4px 15px #f9a8d466" }}>
        💖 GỬI ĐÁNH GIÁ
      </button>
    </div>
  );
}

function ReportPanel({ onClose }) {
  const [reviews, setReviews] = useState([]);
  const [filterMonth, setFilterMonth] = useState("");

  useEffect(() => {
    setReviews(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));
  }, []);

  const filtered = filterMonth
    ? reviews.filter(r => new Date(r.timestamp).getMonth() + 1 === parseInt(filterMonth))
    : reviews;

  const avgAll = filtered.length
    ? (filtered.reduce((s, r) => s + parseFloat(r.avg), 0) / filtered.length).toFixed(1)
    : "-";

  const birthdays = filtered.filter(r => r.isBirthday);

  // const exportCSV = () => {
  //   const header = ["Ngày","Tên","Giới tính","SĐT","Ngày sinh","Điểm TB","Vệ sinh","Nhân viên","Thiết bị","Khung ảnh","Giá cả","Tổng thể","Sinh nhật","Nhận xét"];
  //   const rows = filtered.map(r => [
  //     r.date, r.name, r.gender, r.phone, `${r.dobDay}/${r.dobMonth}/${r.dobYear}`,
  //     r.avg, r.ratings.cleanliness, r.ratings.staff, r.ratings.equipment,
  //     r.ratings.variety, r.ratings.price, r.ratings.overall,
  //     r.isBirthday ? "Có" : "Không", r.comment
  //   ]);
  //   const csv = [header, ...rows].map(row => row.map(c => `"${c||""}"`).join(",")).join("\n");
  //   const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" });
  //   const url = URL.createObjectURL(blob);
  //   const a = document.createElement("a"); a.href = url; a.download = "BooCapture_Danh_Gia.csv"; a.click();
  // };

  const clearData = () => {
    if (window.confirm("Xoá toàn bộ dữ liệu đánh giá?")) {
      localStorage.removeItem(STORAGE_KEY);
      setReviews([]);
    }
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", zIndex: 1000, overflowY: "auto" }}>
      <div style={{ maxWidth: 820, margin: "40px auto", background: "#fff", borderRadius: 20, padding: "2rem", boxShadow: "0 20px 60px rgba(236,72,153,0.15)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h2 style={{ color: "#c0135e", margin: 0, fontSize: 22 }}>📊 Báo cáo đánh giá khách hàng</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer", color: "#999" }}>✕</button>
        </div>

        <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
          <select value={filterMonth} onChange={e => setFilterMonth(e.target.value)}
            style={{ border: "1.5px solid #f9a8d4", borderRadius: 50, padding: "8px 16px", color: "#c0135e", fontWeight: 600 }}>
            <option value="">Tất cả tháng</option>
            {MONTHS.map(m => <option key={m} value={m}>Tháng {m}</option>)}
          </select>
          <button onClick={exportExcel} style={{ background: "#dce7ff", color: "#1d4ed8", border: "1.5px solid #93c5fd", borderRadius: 50, padding: "8px 18px", fontWeight: 700, cursor: "pointer" }}>⬇ Tải Excel</button>
          {/* <button onClick={exportCSV} style={{ background: "#fce7f3", color: "#c0135e", border: "1.5px solid #f9a8d4", borderRadius: 50, padding: "8px 18px", fontWeight: 700, cursor: "pointer" }}>⬇ Xuất CSV</button> */}
          <button onClick={clearData} style={{ background: "#fff0f3", color: "#e11d48", border: "1.5px solid #fda4af", borderRadius: 50, padding: "8px 18px", fontWeight: 700, cursor: "pointer" }}>🗑 Xoá dữ liệu</button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px,1fr))", gap: 12, marginBottom: 24 }}>
          {[
            ["Tổng lượt đánh giá", filtered.length, "💬"],
            ["Điểm trung bình", avgAll, "⭐"],
            ["Khách sinh nhật", birthdays.length, "🎂"],
          ].map(([label, val, icon]) => (
            <div key={label} style={{ background: "linear-gradient(135deg,#fce7f3,#fff0f7)", border: "1.5px solid #f9a8d4", borderRadius: 14, padding: "14px 16px", textAlign: "center" }}>
              <div style={{ fontSize: 28 }}>{icon}</div>
              <div style={{ fontSize: 28, fontWeight: 800, color: "#c0135e" }}>{val}</div>
              <div style={{ fontSize: 12, color: "#888", marginTop: 2 }}>{label}</div>
            </div>
          ))}
        </div>

        {filtered.length === 0
          ? <p style={{ textAlign: "center", color: "#bbb", padding: "2rem" }}>Chưa có đánh giá nào{filterMonth ? ` trong tháng ${filterMonth}` : ""}.</p>
          : (
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead>
                  <tr style={{ background: "#fce7f3" }}>
                    {["Ngày","Tên","SĐT","Ngày sinh","ĐTB","Ghi chú"].map(h => (
                      <th key={h} style={{ padding: "10px 8px", textAlign: "left", color: "#c0135e", fontWeight: 700, whiteSpace: "nowrap" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[...filtered].reverse().map(r => (
                    <tr key={r.id} style={{ borderBottom: "1px solid #fce7f3" }}>
                      <td style={{ padding: "8px", whiteSpace: "nowrap" }}>{r.date}</td>
                      <td style={{ padding: "8px" }}>{r.name} {r.isBirthday && "🎂"}</td>
                      <td style={{ padding: "8px" }}>{r.phone}</td>
                      <td style={{ padding: "8px", whiteSpace: "nowrap" }}>{r.dobDay}/{r.dobMonth}/{r.dobYear}</td>
                      <td style={{ padding: "8px", fontWeight: 700, color: parseFloat(r.avg) >= 8 ? "#16a34a" : parseFloat(r.avg) >= 6 ? "#d97706" : "#dc2626" }}>{r.avg}</td>
                      <td style={{ padding: "8px", color: "#666", fontSize: 12 }}>{r.comment || "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

        {birthdays.length > 0 && (
          <div style={{ marginTop: 20, background: "#fff9db", border: "1.5px solid #fbbf24", borderRadius: 14, padding: "1rem" }}>
            <p style={{ fontWeight: 700, color: "#92400e", marginBottom: 8 }}>🎂 Danh sách khách có sinh nhật:</p>
            {birthdays.map(r => (
              <div key={r.id} style={{ fontSize: 13, color: "#78350f", marginBottom: 4 }}>• {r.name} — {r.phone} — sinh ngày {r.dobDay}/{r.dobMonth}/{r.dobYear}</div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const inp = {
  width: "100%", border: "1.5px solid #f9a8d4", borderRadius: 10, padding: "10px 14px",
  fontSize: 14, outline: "none", boxSizing: "border-box", fontFamily: "inherit",
  background: "#fff9fc",
};
const lbl = { display: "block", fontWeight: 600, color: "#c0135e", fontSize: 13, marginBottom: 5 };

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [showReport, setShowReport] = useState(false);
  const [reviews, setReviews] = useState(() => JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));
  const [adminClicks, setAdminClicks] = useState(0);

  const handleReview = (r) => setReviews(prev => [...prev, r]);

  const handleLogoClick = () => {
    const next = adminClicks + 1;
    setAdminClicks(next);
    if (next >= 5) { setShowReport(true); setAdminClicks(0); }
  };

  const scrollTo = (id) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", background: "#fff9fc", minHeight: "100vh", color: "#222" }}>
      {/* NAV */}
      <nav style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(255,249,252,0.95)", backdropFilter: "blur(10px)", borderBottom: "1px solid #fce7f3", padding: "0 5%" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", maxWidth: 1100, margin: "0 auto", height: 64 }}>
          <div onClick={handleLogoClick} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ background: "linear-gradient(135deg,#f9a8d4,#ec4899)", borderRadius: 12, width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>📷</div>
            <span style={{ fontWeight: 900, fontSize: 20, color: "#c0135e", letterSpacing: 1 }}>BOO CAPTURE</span>
            <span style={{ fontSize: 11, color: "#f472b6", fontWeight: 600, letterSpacing: 2 }}>PHOTOBOOTH</span>
          </div>
          <div style={{ display: "flex", gap: 4 }}>
            {[["home","Trang chủ"],["services","Dịch vụ"],["offers","Ưu đãi"],["review","Đánh giá"],["contact","Liên hệ"]].map(([id, label]) => (
              <button key={id} onClick={() => scrollTo(id)}
                style={{ background: activeSection === id ? "linear-gradient(135deg,#f472b6,#ec4899)" : "none", color: activeSection === id ? "#fff" : "#c0135e", border: "none", borderRadius: 50, padding: "6px 14px", fontWeight: 600, cursor: "pointer", fontSize: 14 }}>
                {label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" style={{ background: "linear-gradient(160deg,#fce7f3 0%,#fff9fc 50%,#fce7f3 100%)", padding: "5rem 5% 4rem", textAlign: "center" }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <div style={{ fontSize: 13, letterSpacing: 3, color: "#f472b6", fontWeight: 700, marginBottom: 12 }}>✦ THIỆP MỜI KHAI TRƯƠNG ✦</div>
          <h1 style={{ fontSize: "clamp(40px, 8vw, 80px)", fontWeight: 900, margin: "0 0 8px", lineHeight: 1.1 }}>
            <span style={{ background: "linear-gradient(135deg,#ec4899,#c0135e)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>BOO</span>
            <span style={{ color: "#222" }}> CAPTURE</span>
          </h1>
          <p style={{ fontSize: 18, color: "#db2777", fontWeight: 600, letterSpacing: 4, marginBottom: 24 }}>PHOTOBOOTH</p>
          <p style={{ fontSize: 16, color: "#666", lineHeight: 1.8, marginBottom: 32 }}>
            Trân trọng kính mời <strong>Quý khách</strong> đến tham dự lễ khai trương.<br />
            Sự hiện diện của Quý khách là niềm vinh hạnh lớn đối với chúng tôi.
          </p>
          <div style={{ display: "inline-flex", gap: 16, flexWrap: "wrap", justifyContent: "center", marginBottom: 40 }}>
            <div style={{ background: "#fff", border: "2px solid #f9a8d4", borderRadius: 16, padding: "16px 24px", minWidth: 160 }}>
              <div style={{ fontSize: 28 }}>📅</div>
              <div style={{ fontWeight: 800, color: "#c0135e", fontSize: 18 }}>24/05/2026</div>
              <div style={{ color: "#888", fontSize: 13 }}>9:00 AM</div>
            </div>
            <div style={{ background: "#fff", border: "2px solid #f9a8d4", borderRadius: 16, padding: "16px 24px", minWidth: 180 }}>
              <div style={{ fontSize: 28 }}>📍</div>
              <div style={{ fontWeight: 800, color: "#c0135e", fontSize: 15 }}>Dốc Kênh Vàng</div>
              <div style={{ color: "#888", fontSize: 13 }}>Trung Kênh – Bắc Ninh</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => scrollTo("review")}
              style={{ background: "linear-gradient(135deg,#f472b6,#ec4899)", color: "#fff", border: "none", borderRadius: 50, padding: "14px 32px", fontWeight: 800, fontSize: 16, cursor: "pointer", boxShadow: "0 8px 24px #f9a8d455" }}>
              💖 Đánh giá ngay
            </button>
            <button onClick={() => scrollTo("offers")}
              style={{ background: "#fff", color: "#ec4899", border: "2px solid #f9a8d4", borderRadius: 50, padding: "14px 32px", fontWeight: 700, fontSize: 16, cursor: "pointer" }}>
              🎀 Xem ưu đãi
            </button>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" style={{ padding: "4rem 5%", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{ fontSize: 12, letterSpacing: 3, color: "#f472b6", fontWeight: 700, marginBottom: 8 }}>TRẢI NGHIỆM</div>
          <h2 style={{ fontSize: 32, fontWeight: 900, color: "#c0135e", margin: 0 }}>Photobooth cùng Boo Capture</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 20 }}>
          {SERVICES.map(s => (
            <div key={s.title} style={{ background: "#fff", border: "1.5px solid #fce7f3", borderRadius: 20, padding: "28px 24px", textAlign: "center", transition: "transform 0.2s, box-shadow 0.2s", cursor: "default" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "0 12px 32px #f9a8d433"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
              <div style={{ fontSize: 44, marginBottom: 12 }}>{s.icon}</div>
              <h3 style={{ fontSize: 16, fontWeight: 800, color: "#c0135e", marginBottom: 8 }}>{s.title}</h3>
              <p style={{ fontSize: 14, color: "#666", lineHeight: 1.6, margin: 0 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* OFFERS */}
      <section id="offers" style={{ background: "linear-gradient(135deg,#fce7f3,#fdf2f8)", padding: "4rem 5%" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
          <div style={{ fontSize: 12, letterSpacing: 3, color: "#f472b6", fontWeight: 700, marginBottom: 8 }}>ƯU ĐÃI ĐẶC BIỆT</div>
          <h2 style={{ fontSize: 32, fontWeight: 900, color: "#c0135e", marginBottom: 40 }}>Ưu đãi khai trương</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 20 }}>
            <div style={{ background: "#fff", border: "2px solid #f9a8d4", borderRadius: 24, padding: "32px 24px", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 6, background: "linear-gradient(90deg,#f472b6,#ec4899)" }} />
              <div style={{ fontSize: 48, marginBottom: 8 }}>🎟️</div>
              <div style={{ fontSize: 13, color: "#f472b6", fontWeight: 700, letterSpacing: 2 }}>VOUCHER GIẢM</div>
              <div style={{ fontSize: 60, fontWeight: 900, color: "#c0135e", lineHeight: 1 }}>20K</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#db2777", background: "#fce7f3", borderRadius: 50, padding: "6px 16px", display: "inline-block", marginTop: 8 }}>♥ MỖI LƯỢT CHỤP ♥</div>
              <div style={{ marginTop: 16, textAlign: "left", fontSize: 13, color: "#666" }}>
                <p style={{ margin: "4px 0" }}>♥ Áp dụng trong ngày 24/05/2026</p>
                <p style={{ margin: "4px 0" }}>♥ Không kết hợp khuyến mãi khác</p>
                <p style={{ margin: "4px 0" }}>♥ Không quy đổi ra tiền mặt</p>
              </div>
            </div>
            <div style={{ background: "#fff", border: "2px solid #fbbf24", borderRadius: 24, padding: "32px 24px", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 6, background: "linear-gradient(90deg,#fbbf24,#f59e0b)" }} />
              <div style={{ fontSize: 48, marginBottom: 8 }}>🎂</div>
              <div style={{ fontSize: 13, color: "#d97706", fontWeight: 700, letterSpacing: 2 }}>ƯU ĐÃI SINH NHẬT</div>
              <div style={{ fontSize: 28, fontWeight: 900, color: "#92400e", lineHeight: 1.3, margin: "8px 0" }}>Giảm đặc biệt cho khách sinh nhật!</div>
              <div style={{ marginTop: 16, textAlign: "left", fontSize: 13, color: "#666" }}>
                <p style={{ margin: "4px 0" }}>🎂 Áp dụng cho ngày sinh nhật thực tế</p>
                <p style={{ margin: "4px 0" }}>🪪 Kiểm tra CCCD để xác nhận</p>
                <p style={{ margin: "4px 0" }}>✨ Áp dụng cho cả khách lần đầu</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REVIEW */}
      <section id="review" style={{ padding: "4rem 5%" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <div style={{ fontSize: 12, letterSpacing: 3, color: "#f472b6", fontWeight: 700, marginBottom: 8 }}>SAU KHI TRẢI NGHIỆM</div>
            <h2 style={{ fontSize: 32, fontWeight: 900, color: "#c0135e", marginBottom: 8 }}>Đánh giá dịch vụ</h2>
            <p style={{ color: "#888", fontSize: 15 }}>Ý kiến của bạn giúp chúng tôi phục vụ tốt hơn mỗi ngày 💖</p>
          </div>
          <div style={{ background: "#fff", border: "1.5px solid #fce7f3", borderRadius: 24, padding: "32px", boxShadow: "0 8px 32px #f9a8d422" }}>
            <ReviewForm onSubmit={handleReview} />
          </div>
          {reviews.length > 0 && (
            <p style={{ textAlign: "center", marginTop: 16, fontSize: 14, color: "#f472b6" }}>
              💬 Đã có <strong>{reviews.length}</strong> lượt đánh giá · Điểm TB: <strong>{(reviews.reduce((s, r) => s + parseFloat(r.avg), 0) / reviews.length).toFixed(1)}</strong>/10
            </p>
          )}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ background: "linear-gradient(135deg,#fce7f3,#fff)", padding: "4rem 5%" }}>
        <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: 28, fontWeight: 900, color: "#c0135e", marginBottom: 24 }}>Liên hệ với chúng tôi</h2>
          <div style={{ display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="tel:0852727868" style={{ background: "#fff", border: "2px solid #f9a8d4", borderRadius: 16, padding: "20px 28px", textDecoration: "none", color: "#c0135e", fontWeight: 700, fontSize: 18, display: "flex", alignItems: "center", gap: 10 }}>
              📞 0852727868
            </a>
            <div style={{ background: "#fff", border: "2px solid #fce7f3", borderRadius: 16, padding: "20px 28px", color: "#555", fontSize: 14, maxWidth: 260 }}>
              <div style={{ fontSize: 22 }}>📍</div>
              <div style={{ fontWeight: 700, color: "#c0135e" }}>Dốc Kênh Vàng</div>
              <div>Trung Kênh – Bắc Ninh</div>
            </div>
          </div>
          <div style={{ marginTop: 24, display: "flex", gap: 12, justifyContent: "center" }}>
            {["Facebook", "Instagram", "TikTok"].map(s => (
              <span key={s} style={{ background: "linear-gradient(135deg,#f9a8d4,#ec4899)", color: "#fff", borderRadius: 50, padding: "8px 20px", fontWeight: 700, fontSize: 13 }}>{s}</span>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#c0135e", color: "#fce7f3", textAlign: "center", padding: "1.5rem", fontSize: 13 }}>
        <p style={{ margin: 0 }}>© 2026 BOO CAPTURE Photobooth · Dốc Kênh Vàng, Trung Kênh – Bắc Ninh</p>
        <p style={{ margin: "4px 0 0", fontSize: 11, opacity: 0.7 }}>Click logo 5 lần để truy cập báo cáo quản lý</p>
      </footer>

      {showReport && <ReportPanel onClose={() => setShowReport(false)} />}
    </div>
  );
}
