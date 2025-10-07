import React, { useMemo, useState } from 'react'

const BRAND = {
  name: 'ChessFighters',
  phone: '0909 123 456',
  zalo: '0909123456',
  email: 'chessfighters.vn@gmail.com',
  mapUrl: 'https://maps.app.goo.gl/xxxxxx',
  tagline: 'Lớp cờ vua cho trẻ 4–15 tuổi tại Vạn Phúc City & các cơ sở',
  cta: 'Đăng ký học thử miễn phí',
};

const COURSES = [
  {
    code: 'VL1',
    name: 'Vỡ Lòng 1',
    audience: 'Mới bắt đầu | 4–8 tuổi',
    outcomes: [
      'Nhận biết quân cờ & luật cơ bản',
      'Biết chiếu tướng, nhập thành',
      'Tập trung & tư duy bước đầu',
    ],
    price: 2990000,
    lessons: 16,
    promo: 'Giảm 10% khi đánh giá Google Maps',
  },
  {
    code: 'VL2',
    name: 'Vỡ Lòng 2',
    audience: 'Đã qua VL1 | 6–12 tuổi',
    outcomes: [
      'Khai cuộc cơ bản (Ý, Queen\'s Pawn)',
      'Đòn chiến thuật: ghim, xiên, chiếu đôi',
      'Kỹ năng ghi biên bản, đồng hồ',
    ],
    price: 2990000,
    lessons: 16,
    promo: 'Ưu đãi anh/chị em học cùng: -5%',
  },
  {
    code: 'NK1',
    name: 'Năng Khiếu 1',
    audience: '~800–1200 Elo (ước lượng)',
    outcomes: [
      'Khai cuộc Ý (Trắng), phòng thủ Sicilian (Đen)',
      'Chiến thuật nâng cao, tàn cuộc cơ bản',
      'Đánh giá vị trí & lập kế hoạch',
    ],
    price: 3490000,
    lessons: 16,
    promo: 'Tặng sách 60.000đ khi đăng ký theo nhóm 3+',
  },
];

const SCHEDULE = [
  { branch: 'Vạn Phúc City', room: 'Phòng A1', course: 'VL1', day: 'Thứ 2', time: '18:00–19:00', teacher: 'Thầy Thành', seats: { size: 10, enrolled: 7 } },
  { branch: 'Vạn Phúc City', room: 'Phòng A2', course: 'VL2', day: 'Thứ 5', time: '20:00–21:00', teacher: 'Thầy Duy', seats: { size: 10, enrolled: 8 } },
  { branch: 'Cityland Park Hills', room: 'B1', course: 'NK1', day: 'Thứ 7', time: '09:00–10:30', teacher: 'Cô Linh', seats: { size: 10, enrolled: 5 } },
  { branch: 'Gò Vấp', room: 'C2', course: 'VL1', day: 'Chủ nhật', time: '15:00–16:00', teacher: 'Thầy Long', seats: { size: 10, enrolled: 6 } },
];

const currency = (v) => v.toLocaleString('vi-VN') + 'đ';
const days = ['Thứ 2','Thứ 3','Thứ 4','Thứ 5','Thứ 6','Thứ 7','Chủ nhật'];

export default function App() {
  const [branch, setBranch] = useState('Tất cả cơ sở');
  const [day, setDay] = useState('Tất cả ngày');
  const [search, setSearch] = useState('');

  const branches = useMemo(() => ['Tất cả cơ sở', ...Array.from(new Set(SCHEDULE.map(s => s.branch)))], []);
  const dayOpts = ['Tất cả ngày', ...days];

  const filtered = useMemo(() => {
    return SCHEDULE.filter(s => {
      const okBranch = branch === 'Tất cả cơ sở' || s.branch === branch;
      const okDay = day === 'Tất cả ngày' || s.day === day;
      const q = search.trim().toLowerCase();
      const okQ = !q || `${s.course} ${s.teacher} ${s.time} ${s.room}`.toLowerCase().includes(q);
      return okBranch && okDay && okQ;
    });
  }, [branch, day, search]);

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <header className="sticky top-0 z-40 border-b bg-white/80 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-black text-white grid place-items-center font-bold">CF</div>
            <div>
              <div className="font-bold">{BRAND.name}</div>
              <div className="text-xs text-neutral-500">{BRAND.tagline}</div>
            </div>
          </div>
          <a href="#dang-ky" className="rounded-2xl px-4 py-2 bg-black text-white text-sm font-medium shadow hover:opacity-90">{BRAND.cta}</a>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 pt-10 pb-8 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold leading-tight">Cùng con giỏi cờ vua từ hôm nay</h1>
          <p className="mt-3 text-neutral-600">Chương trình theo lộ trình từ Vỡ Lòng đến Năng Khiếu, học thử miễn phí, lớp tối đa 8–10 học viên.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="#khoa-hoc" className="rounded-xl border px-4 py-2 text-sm font-medium hover:bg-neutral-100">Xem khóa học</a>
            <a href="#lich-hoc" className="rounded-xl border px-4 py-2 text-sm font-medium hover:bg-neutral-100">Xem lịch học</a>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-[16/10] w-full rounded-2xl bg-gradient-to-br from-yellow-100 via-white to-purple-100 border shadow-inner" />
          <div className="absolute -bottom-3 -right-3 rounded-xl bg-white px-3 py-2 text-xs shadow">Hotline: <b>{BRAND.phone}</b></div>
        </div>
      </section>

      <section id="khoa-hoc" className="mx-auto max-w-6xl px-4 py-8">
        <h2 className="text-2xl font-bold">Khóa học</h2>
        <p className="text-neutral-600 mt-1">Chọn khóa phù hợp với trình độ của bé.</p>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          {COURSES.map(c => (
            <div key={c.code} className="rounded-2xl border bg-white p-5 shadow-sm hover:shadow-md transition">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold">{c.name}</h3>
                <span className="rounded-full border px-2 py-1 text-xs">{c.code}</span>
              </div>
              <div className="text-sm text-neutral-600 mt-1">{c.audience}</div>
              <ul className="mt-3 space-y-2 text-sm list-disc pl-5">
                {c.outcomes.map((o, i) => <li key={i}>{o}</li>)}
              </ul>
              <div className="mt-4 flex items-baseline gap-2">
                <div className="text-2xl font-extrabold">{currency(c.price)}</div>
                <div className="text-xs text-neutral-500">/{c.lessons} buổi</div>
              </div>
              {c.promo && <div className="mt-2 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-2 py-1 inline-block">{c.promo}</div>}
              <a href="#dang-ky" className="mt-4 inline-block rounded-xl bg-black text-white px-4 py-2 text-sm font-medium">Đăng ký</a>
            </div>
          ))}
        </div>
      </section>

      <section id="lich-hoc" className="mx-auto max-w-6xl px-4 py-8">
        <h2 className="text-2xl font-bold">Lịch học</h2>
        <p className="text-neutral-600 mt-1">Lọc theo cơ sở/ngày, tìm theo giáo viên/khung giờ/phòng.</p>

        <div className="mt-4 grid md:grid-cols-4 gap-3">
          <select value={branch} onChange={e=>setBranch(e.target.value)} className="rounded-xl border px-3 py-2 bg-white">
            {branches.map(b => <option key={b}>{b}</option>)}
          </select>
          <select value={day} onChange={e=>setDay(e.target.value)} className="rounded-xl border px-3 py-2 bg-white">
            {dayOpts.map(d => <option key={d}>{d}</option>)}
          </select>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Tìm: giáo viên, giờ, phòng…" className="rounded-xl border px-3 py-2 bg-white md:col-span-2"/>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[720px] border-separate border-spacing-y-4">
            <thead>
              <tr className="text-left text-sm text-neutral-500">
                <th>Cơ sở</th>
                <th>Phòng</th>
                <th>Khóa</th>
                <th>Ngày</th>
                <th>Giờ</th>
                <th>Giáo viên</th>
                <th>Sĩ số</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s, idx) => {
                const full = s.seats.enrolled >= s.seats.size;
                const left = Math.max(0, s.seats.size - s.seats.enrolled);
                return (
                  <tr key={idx} className="bg-white rounded-xl shadow-sm">
                    <td className="px-3 py-3 font-medium">{s.branch}</td>
                    <td className="px-3 py-3">{s.room}</td>
                    <td className="px-3 py-3">
                      <span className="rounded-full border px-2 py-1 text-xs">{s.course}</span>
                    </td>
                    <td className="px-3 py-3">{s.day}</td>
                    <td className="px-3 py-3">{s.time}</td>
                    <td className="px-3 py-3">{s.teacher}</td>
                    <td className="px-3 py-3 text-sm">
                      <span className={full ? 'rounded-lg px-2 py-1 border bg-red-50 border-red-200 text-red-700' : 'rounded-lg px-2 py-1 border bg-emerald-50 border-emerald-200 text-emerald-700'}>
                        {full ? 'Đủ lớp' : `Còn ${left} chỗ`}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-right">
                      <a href="#dang-ky" className="rounded-xl bg-black text-white px-3 py-2 text-sm font-medium">Giữ chỗ</a>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="text-center text-neutral-500 py-10">Không tìm thấy buổi học phù hợp.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section id="dang-ky" className="mx-auto max-w-6xl px-4 py-10">
        <div className="rounded-3xl border bg-white p-6 md:p-8 shadow-sm">
          <h3 className="text-xl font-bold">{BRAND.cta}</h3>
          <p className="text-neutral-600 mt-1">Điền thông tin, đội ngũ sẽ liên hệ tư vấn và sắp lớp phù hợp cho bé.</p>
          <form className="mt-5 grid md:grid-cols-2 gap-4" onSubmit={(e)=>{e.preventDefault(); alert('Đã gửi thông tin! Chúng tôi sẽ liên hệ sớm nhất.');}}>
            <input required placeholder="Họ và tên phụ huynh" className="rounded-xl border px-3 py-3 bg-white"/>
            <input required placeholder="Số điện thoại/Zalo" className="rounded-xl border px-3 py-3 bg-white"/>
            <input placeholder="Tên học viên" className="rounded-xl border px-3 py-3 bg-white"/>
            <select className="rounded-xl border px-3 py-3 bg-white">
              {COURSES.map(c=> <option key={c.code}>{c.name}</option>)}
            </select>
            <textarea placeholder="Nhu cầu, thời gian rảnh, cơ sở mong muốn…" className="md:col-span-2 rounded-xl border px-3 py-3 bg-white min-h-[100px]"/>
            <button className="md:col-span-2 rounded-2xl bg-black text-white px-5 py-3 font-medium">Gửi đăng ký</button>
          </form>
        </div>
      </section>

      <section id="lien-he" className="mx-auto max-w-6xl px-4 pb-12">
        <div className="grid md:grid-cols-2 gap-6 items-start">
          <div className="rounded-3xl border bg-white p-6 shadow-sm">
            <h3 className="text-xl font-bold">Liên hệ</h3>
            <ul className="mt-3 space-y-2 text-neutral-700">
              <li><b>Hotline:</b> {BRAND.phone}</li>
              <li><b>Zalo:</b> {BRAND.zalo}</li>
              <li><b>Email:</b> {BRAND.email}</li>
            </ul>
            <a href={BRAND.mapUrl} target="_blank" rel="noreferrer" className="mt-4 inline-block rounded-xl border px-4 py-2 text-sm font-medium hover:bg-neutral-100">Xem bản đồ</a>
            <div className="mt-4 text-xs text-neutral-500">*Có thể thêm nhiều cơ sở, lịch riêng từng cơ sở ở mục Lịch học.</div>
          </div>
          <div className="rounded-3xl border bg-white p-2 shadow-sm">
            <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl">
              <div className="w-full h-full grid place-items-center text-neutral-500 text-sm">Bản đồ cơ sở (nhúng Google Maps)</div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t bg-white">
        <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-neutral-600 flex flex-col md:flex-row items-center justify-between gap-2">
          <div>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</div>
          <div className="flex items-center gap-4">
            <a href="#khoa-hoc" className="hover:underline">Khóa học</a>
            <a href="#lich-hoc" className="hover:underline">Lịch học</a>
            <a href="#dang-ky" className="hover:underline">Đăng ký</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
