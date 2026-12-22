// How people get Sisaldo. This is the one place to change when the app goes public.
//
// Today: a closed test on Google Play. Every button and the steps on the landing page
// and in the guide read the two links below.
//
// Once the Play page is public: put its address in `store`. The join steps go away
// and every button becomes "Buka di Google Play" / "Open in Google Play".
export const PLAY: { store: string | null; group: string; optIn: string } = {
  store: null,
  group: "https://groups.google.com/g/sisaldo-testers",
  optIn: "https://play.google.com/apps/testing/com.sisaldo.app",
};

type Lang = "id" | "en";

/** The label on every button that leads to getting the app. */
export const GET_APP: Record<Lang, string> = PLAY.store
  ? { id: "Buka di Google Play", en: "Open in Google Play" }
  : { id: "Ikut tes tertutup", en: "Join the closed test" };

export const JOIN: Record<Lang, { why: string; steps: { title: string; body: string; link?: { label: string; href: string } }[]; need: string }> = {
  id: {
    why: "Sisaldo sudah ada di Google Play, tapi masih tes tertutup. Sebelum aplikasinya boleh dibuka untuk umum, Google minta minimal 12 orang ikut tes selama 14 hari. Kamu bisa ikut, dan aplikasinya langsung bisa dipakai.",
    steps: [
      {
        title: "Gabung ke grup tester",
        body: "Pakai Gmail yang ada di HP Android kamu, lalu tap Gabung ke grup di atas. Tulisan “tidak memiliki izin” di bawahnya abaikan saja, itu normal.",
        link: { label: "Buka grup tester", href: PLAY.group },
      },
      {
        title: "Jadi tester di Google Play",
        body: "Buka link ini di HP, login pakai Gmail yang sama, lalu tap Become a tester.",
        link: { label: "Buka halaman tes", href: PLAY.optIn },
      },
      { title: "Install dari Google Play", body: "Di halaman yang sama, tap Download it on Google Play, lalu Install." },
      { title: "Biarkan terpasang 14 hari", body: "Buka sesekali. Tidak wajib dipakai terus. Kalau ada yang aneh atau bikin bingung, kirim masukan dari halaman Sisaldo di Google Play." },
    ],
    need: "Butuh HP Android 7.0 atau lebih baru. Tidak perlu daftar akun apa pun di aplikasinya.",
  },
  en: {
    why: "Sisaldo is on Google Play, but still in a closed test. Before it can open to everyone, Google asks for at least 12 people testing for 14 days. You can join, and the app is yours to use right away.",
    steps: [
      {
        title: "Join the tester group",
        body: "Use the Gmail on your Android phone, then tap Join group at the top. Ignore the “You don't have permission” text under it, that is normal.",
        link: { label: "Open the tester group", href: PLAY.group },
      },
      {
        title: "Become a tester on Google Play",
        body: "Open this link on the phone, signed in with that same Gmail, and tap Become a tester.",
        link: { label: "Open the test page", href: PLAY.optIn },
      },
      { title: "Install from Google Play", body: "On the same page, tap Download it on Google Play, then Install." },
      { title: "Keep it installed for 14 days", body: "Open it now and then. You don't have to use it all the time. If anything looks odd or confusing, send feedback from Sisaldo's page on Google Play." },
    ],
    need: "You need a phone on Android 7.0 or newer. There is no sign-up inside the app.",
  },
};
