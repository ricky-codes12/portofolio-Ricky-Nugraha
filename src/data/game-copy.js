const content = {
  id: {
    title: "Jaga Sinyal", intro: "Mini game dari pengalaman saya membuat Hexa.Simulator. Pencet sensor yang putus sebelum datanya hilang, dan jangan pencet yang masih tersambung.",
    play: "Main 30 detik", again: "Main lagi", quit: "Berhenti", loading: "Memuat game…", failed: "Game gagal dimuat. Muat ulang halaman untuk mencoba lagi.",
    score: "Skor", missed: "Terlewat", time: "Waktu", best: "Skor terbaik", newBest: "Skor terbaik baru!", online: "tersambung", lost: "putus",
    sensors: ["GPS", "Suhu", "Air", "Listrik", "Getaran", "Pintu"],
  },
  en: {
    title: "Keep the signal", intro: "A mini game based on my work on Hexa.Simulator. Tap sensors that drop out before their data is lost, and leave the connected ones alone.",
    play: "Play for 30 seconds", again: "Play again", quit: "Stop", loading: "Loading game…", failed: "The game did not load. Reload the page to try again.",
    score: "Score", missed: "Missed", time: "Time", best: "Best score", newBest: "New best score!", online: "connected", lost: "disconnected",
    sensors: ["GPS", "Heat", "Water", "Power", "Motion", "Door"],
  },
  zh: {
    title: "守住信号", intro: "这款小游戏源自我开发 Hexa.Simulator 的经历。在数据丢失前点击断线的传感器，不要点击仍在线的传感器。",
    play: "玩 30 秒", again: "再玩一次", quit: "停止", loading: "正在加载游戏…", failed: "游戏加载失败，请刷新页面重试。",
    score: "得分", missed: "错过", time: "时间", best: "最高分", newBest: "新的最高分！", online: "已连接", lost: "已断线",
    sensors: ["GPS", "温度", "水位", "电力", "震动", "门禁"],
  },
  ar: {
    title: "حافظ على الإشارة", intro: "لعبة صغيرة مستوحاة من عملي على Hexa.Simulator. اضغط على المستشعر المنقطع قبل ضياع بياناته، ولا تضغط على المستشعرات المتصلة.",
    play: "العب 30 ثانية", again: "العب مجددًا", quit: "إيقاف", loading: "جارٍ تحميل اللعبة…", failed: "تعذّر تحميل اللعبة. أعد تحميل الصفحة للمحاولة مجددًا.",
    score: "النتيجة", missed: "الفائتة", time: "الوقت", best: "أفضل نتيجة", newBest: "أفضل نتيجة جديدة!", online: "متصل", lost: "منقطع",
    sensors: ["GPS", "الحرارة", "المياه", "الكهرباء", "الاهتزاز", "الباب"],
  },
};

export const getGameCopy = (language) => content[language] ?? content.en;
