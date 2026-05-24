import { useState, useEffect } from "react";
import * as XLSX from "xlsx";

const STORAGE_KEY = "boo_capture_reviews";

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
  const [form, setForm] = useState({ name: "", phone: "", gender: "", dobDay: "", dobMonth: "", dobYear: "", comment: "" });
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
    if (!form.gender) return setError("Vui lòng chọn giới tính.");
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
        <button onClick={() => { setSubmitted(false); setForm({ name:"",phone:"",gender:"",dobDay:"",dobMonth:"",dobYear:"",comment:"" }); setRatings({}); setIsBirthday(false); }}
          style={{ marginTop: 12, background: "linear-gradient(135deg,#f472b6,#ec4899)", color: "#fff", border: "none", borderRadius: 50, padding: "10px 28px", fontWeight: 700, cursor: "pointer", fontSize: 15 }}>
          Đánh giá thêm
        </button>
      </div>
    );
  }

  const inp = {
    width: "100%", border: "1.5px solid #f9a8d4", borderRadius: 10, padding: "10px 14px",
    fontSize: 14, outline: "none", boxSizing: "border-box", fontFamily: "inherit",
    background: "#fff9fc",
  };
  const lbl = { display: "block", fontWeight: 600, color: "#c0135e", fontSize: 13, marginBottom: 5 };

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
          <label style={lbl}>Giới tính *</label>
          <select style={inp} value={form.gender} onChange={e => handleField("gender", e.target.value)}>
            <option value="">Chọn giới tính</option>
            <option value="Nam">Nam ♂️</option>
            <option value="Nữ">Nữ ♀️</option>
            <option value="Khác">Khác 🌈</option>
          </select>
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

  const previewList = () => {
    const previewWindow = window.open("", "_blank", "width=1100,height=700,scrollbars=yes");
    if (!previewWindow) return;

    const rows = filtered.map(r => (
      `<tr style=\"${r.isBirthday ? 'background:#fff8c6;' : ''}\">` +
      `<td style=\"padding:8px;white-space:nowrap;\">${r.date}</td>` +
      `<td style=\"padding:8px;\">${r.name} ${r.isBirthday ? '🎂' : ''}</td>` +
      `<td style=\"padding:8px;white-space:nowrap;\">${r.gender}</td>` +
      `<td style=\"padding:8px;\">${r.phone}</td>` +
      `<td style=\"padding:8px;white-space:nowrap;\">${r.dobDay}/${r.dobMonth}/${r.dobYear}</td>` +
      `<td style=\"padding:8px;font-weight:700;color:${parseFloat(r.avg) >= 8 ? '#16a34a' : parseFloat(r.avg) >= 6 ? '#d97706' : '#dc2626'};\">${r.avg}</td>` +
      `<td style=\"padding:8px;color:#666;font-size:12px;\">${r.comment || '—'}</td>` +
      `</tr>`
    )).join("");

    const html = `<!DOCTYPE html>
      <html lang="vi">
      <head>
        <meta charset="UTF-8" />
        <title>Preview danh sách đánh giá</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 24px; background: #f9f5ff; color: #222; }
          h1 { color: #c0135e; }
          table { width: 100%; border-collapse: collapse; margin-top: 18px; }
          th, td { border: 1px solid #f3d6e5; }
          th { background: #ffe7f2; color: #c0135e; padding: 10px; text-align: left; }
          tr:hover { background: #fff1f8; }
          .notice { margin-top: 12px; font-size: 14px; color: #444; }
          .highlight { background: #fff8c6; }
        </style>
      </head>
      <body>
        <h1>Preview danh sách đánh giá</h1>
        <p class="notice">Các khách hàng có sinh nhật sẽ được tô vàng. Đây là bản xem trước trước khi tải file CSV.</p>
        <table>
          <thead>
            <tr>
              <th>Ngày</th>
              <th>Tên</th>
              <th>Giới tính</th>
              <th>SĐT</th>
              <th>Ngày sinh</th>
              <th>ĐTB</th>
              <th>Ghi chú</th>
            </tr>
          </thead>
          <tbody>
            ${rows}
          </tbody>
        </table>
      </body>
      </html>`;

    previewWindow.document.write(html);
    previewWindow.document.close();
  };

  const exportExcel = () => {
    const wb = XLSX.utils.book_new();
    const header = ["Ngày","Tên","Giới tính","SĐT","Ngày sinh","Điểm TB","Vệ sinh","Nhân viên","Thiết bị","Khung ảnh","Giá cả","Tổng thể","Sinh nhật","Nhận xét"];
    const aoa = [header, ...filtered.map(r => [
      r.date,
      r.name,
      r.gender,
      r.phone,
      `${r.dobDay}/${r.dobMonth}/${r.dobYear}`,
      r.avg,
      r.ratings.cleanliness,
      r.ratings.staff,
      r.ratings.equipment,
      r.ratings.variety,
      r.ratings.price,
      r.ratings.overall,
      r.isBirthday ? "Có" : "Không",
      r.comment,
    ])];
    const ws = XLSX.utils.aoa_to_sheet(aoa);
    const range = XLSX.utils.decode_range(ws['!ref']);
    for (let R = range.s.r + 1; R <= range.e.r; ++R) {
      const isBirthdayRow = filtered[R - 1].isBirthday;
      if (isBirthdayRow) {
        for (let C = range.s.c; C <= range.e.c; ++C) {
          const cellAddress = XLSX.utils.encode_cell({ r: R, c: C });
          const cell = ws[cellAddress];
          if (cell) {
            cell.s = {
              fill: { fgColor: { rgb: "FFFF99" } },
            };
          }
        }
      }
    }
    ws['!cols'] = [{ wpx: 90 }, { wpx: 140 }, { wpx: 90 }, { wpx: 110 }, { wpx: 100 }, { wpx: 60 }, { wpx: 70 }, { wpx: 90 }, { wpx: 90 }, { wpx: 90 }, { wpx: 80 }, { wpx: 80 }, { wpx: 70 }, { wpx: 180 }];
    XLSX.utils.book_append_sheet(wb, ws, "DanhGia");
    const wbout = XLSX.write(wb, { bookType: "xlsx", type: "array", cellStyles: true });
    const blob = new Blob([wbout], { type: "application/octet-stream" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "BooCapture_Danh_Gia.xlsx";
    a.click();
  };

//   const exportCSV = () => {
//     const header = ["Ngày","Tên","Giới tính","SĐT","Ngày sinh","Điểm TB","Vệ sinh","Nhân viên","Thiết bị","Khung ảnh","Giá cả","Tổng thể","Sinh nhật","Nhận xét"];
//     const rows = filtered.map(r => [
//       r.date, r.name, r.gender, r.phone, `${r.dobDay}/${r.dobMonth}/${r.dobYear}`,
//       r.avg, r.ratings.cleanliness, r.ratings.staff, r.ratings.equipment,
//       r.ratings.variety, r.ratings.price, r.ratings.overall,
//       r.isBirthday ? "Có" : "Không", r.comment
//     ]);
//     const csv = [header, ...rows].map(row => row.map(c => `"${c||""}"`).join(",")).join("\n");
//     const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement("a"); a.href = url; a.download = "BooCapture_Danh_Gia.csv"; a.click();
//   };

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
          <button onClick={previewList} style={{ background: "#fff7c5", color: "#a46d00", border: "1.5px solid #f5d26c", borderRadius: 50, padding: "8px 18px", fontWeight: 700, cursor: "pointer" }}>👁️ Xem trước</button>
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
                    {["Ngày","Tên","Giới tính","SĐT","Ngày sinh","ĐTB","Ghi chú"].map(h => (
                      <th key={h} style={{ padding: "10px 8px", textAlign: "left", color: "#c0135e", fontWeight: 700, whiteSpace: "nowrap" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[...filtered].reverse().map(r => (
                    <tr key={r.id} style={{ borderBottom: "1px solid #fce7f3", background: r.isBirthday ? "#fff8c6" : "transparent" }}>
                      <td style={{ padding: "8px", whiteSpace: "nowrap" }}>{r.date}</td>
                      <td style={{ padding: "8px" }}>{r.name} {r.isBirthday && "🎂"}</td>
                      <td style={{ padding: "8px", whiteSpace: "nowrap" }}>{r.gender}</td>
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

export { ReviewForm, ReportPanel, StarRating, CRITERIA, MONTHS, STORAGE_KEY };
