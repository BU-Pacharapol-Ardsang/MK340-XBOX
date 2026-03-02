import { CuratedCollections, Game } from "@/lib/types";

export const gameCatalog: Game[] = [
  {
    slug: "forza-horizon-5",
    title: "Forza Horizon 5",
    genre: "Racing",
    description:
      "ขับรถในโลกเปิดขนาดใหญ่ สลับโหมดแข่งจริงจังหรือขับชิลกับเพื่อนได้ตลอดเวลา",
    trailerUrl: "https://www.youtube.com/embed/FYH9n37B7Yw",
    tags: ["open world", "chill", "multiplayer", "co-op", "cars"],
    whyYouWillLikeThis: [
      "ขับได้ทั้งสายชิลและสายทำเวลา",
      "รองรับเล่นกับเพื่อนได้ง่าย",
      "ภาพสวยและกิจกรรมเยอะมาก"
    ],
    minRequirements: ["CPU 4-core", "RAM 8GB", "GPU 4GB VRAM"],
    playTime: "Long",
    difficulty: "Easy",
    coOp: true,
    multiplayer: true,
    controllerSupport: true,
    status: "stable",
    rating: 9.2,
    popularScore: 95,
    addedAt: "2024-11-12",
    accent: "#35d26f"
  },
  {
    slug: "halo-infinite",
    title: "Halo Infinite",
    genre: "Shooter",
    description:
      "FPS ไซไฟที่มีทั้งแคมเปญและโหมดออนไลน์ เหมาะกับสายยิงที่อยากเล่นกับทีม",
    trailerUrl: "https://www.youtube.com/embed/PyMlV5_HRWk",
    tags: ["fps", "story", "multiplayer", "sci-fi", "co-op"],
    whyYouWillLikeThis: [
      "จังหวะเกมเร็ว เล่นแล้วไม่เบื่อ",
      "มีทั้งโหมดเนื้อเรื่องและแข่งขัน",
      "เหมาะกับการเล่นคุยกับเพื่อน"
    ],
    minRequirements: ["CPU i5 class", "RAM 8GB", "GPU GTX 1050 Ti"],
    playTime: "Medium",
    difficulty: "Medium",
    coOp: true,
    multiplayer: true,
    controllerSupport: true,
    status: "stable",
    rating: 8.6,
    popularScore: 88,
    addedAt: "2024-03-19",
    accent: "#4dd6e1"
  },
  {
    slug: "sea-of-thieves",
    title: "Sea of Thieves",
    genre: "Adventure",
    description:
      "ออกเรือโจรสลัด สำรวจโลกทะเลเปิด เล่น co-op กับเพื่อนแล้วสนุกมาก",
    trailerUrl: "https://www.youtube.com/embed/r5JIBaasuE8",
    tags: ["co-op", "multiplayer", "online", "chill", "pirate"],
    whyYouWillLikeThis: [
      "กิจกรรม co-op หลากหลาย",
      "เหมาะกับการเล่นเป็นทีม",
      "มีคอนเทนต์อัปเดตต่อเนื่อง"
    ],
    minRequirements: ["CPU i3 class", "RAM 8GB", "GPU GTX 650"],
    playTime: "Long",
    difficulty: "Medium",
    coOp: true,
    multiplayer: true,
    controllerSupport: true,
    status: "stable",
    rating: 8.4,
    popularScore: 90,
    addedAt: "2025-01-08",
    accent: "#44c2ff"
  },
  {
    slug: "palworld",
    title: "Palworld",
    genre: "Survival",
    description:
      "จับมอน สร้างฐาน และเอาตัวรอดในโลกกว้าง เล่นกับเพื่อนได้สูงสุดหลายคน",
    trailerUrl: "https://www.youtube.com/embed/uYoln3kP5m4",
    tags: ["new", "co-op", "crafting", "open world", "friends"],
    whyYouWillLikeThis: [
      "สาย survival + crafting ได้ครบ",
      "เล่น co-op แล้วคอนเทนต์ยิ่งสนุก",
      "เป้าหมายในเกมเยอะ เล่นได้ยาว"
    ],
    minRequirements: ["CPU i5 class", "RAM 16GB", "GPU GTX 1050"],
    playTime: "Long",
    difficulty: "Medium",
    coOp: true,
    multiplayer: true,
    controllerSupport: true,
    status: "new",
    rating: 8.3,
    popularScore: 93,
    addedAt: "2025-12-15",
    accent: "#5ae08a"
  },
  {
    slug: "persona-3-reload",
    title: "Persona 3 Reload",
    genre: "RPG",
    description:
      "JRPG เนื้อเรื่องเข้มข้น ระบบต่อสู้เทิร์นเบส เล่นเดี่ยวและอินกับสตอรี่มาก",
    trailerUrl: "https://www.youtube.com/embed/DG_4h6Kf8gA",
    tags: ["new", "story", "jrpg", "single-player", "anime"],
    whyYouWillLikeThis: [
      "เนื้อเรื่องและตัวละครเด่นมาก",
      "ระบบต่อสู้เข้าใจง่ายแต่ลึก",
      "เหมาะกับคนชอบเกมยาวคุ้มเวลา"
    ],
    minRequirements: ["CPU i5 class", "RAM 8GB", "GPU GTX 650 Ti"],
    playTime: "Long",
    difficulty: "Medium",
    coOp: false,
    multiplayer: false,
    controllerSupport: true,
    status: "new",
    rating: 9,
    popularScore: 82,
    addedAt: "2025-11-07",
    accent: "#7ad667"
  },
  {
    slug: "hi-fi-rush",
    title: "Hi-Fi Rush",
    genre: "Action",
    description:
      "เกมแอ็กชันจังหวะดนตรี เล่นสนุก สปีดดี และสไตล์ภาพโดดเด่น",
    trailerUrl: "https://www.youtube.com/embed/pgd4aU56Kig",
    tags: ["story", "single-player", "stylish", "music", "action"],
    whyYouWillLikeThis: [
      "จังหวะต่อสู้ลื่นและมีเอกลักษณ์",
      "ภาพและเสียงโดดเด่นมาก",
      "เล่นจบได้ไม่ยืดเกินไป"
    ],
    minRequirements: ["CPU i5 class", "RAM 8GB", "GPU GTX 1050"],
    playTime: "Medium",
    difficulty: "Medium",
    coOp: false,
    multiplayer: false,
    controllerSupport: true,
    status: "stable",
    rating: 8.8,
    popularScore: 79,
    addedAt: "2024-08-18",
    accent: "#6ccf54"
  },
  {
    slug: "grounded",
    title: "Grounded",
    genre: "Survival",
    description:
      "เอาตัวรอดในสวนหลังบ้านไซซ์ย่อส่วน เก็บของ สร้างฐาน และออกสำรวจกับเพื่อน",
    trailerUrl: "https://www.youtube.com/embed/RX9sQ7QWj7k",
    tags: ["co-op", "crafting", "story", "friends", "adventure"],
    whyYouWillLikeThis: [
      "ระบบสร้างฐานสนุกและละเอียด",
      "เหมาะกับการเล่น co-op ยาว ๆ",
      "มีความท้าทายกำลังดี"
    ],
    minRequirements: ["CPU i5 class", "RAM 8GB", "GPU GTX 770"],
    playTime: "Long",
    difficulty: "Medium",
    coOp: true,
    multiplayer: true,
    controllerSupport: true,
    status: "stable",
    rating: 8.5,
    popularScore: 84,
    addedAt: "2024-09-30",
    accent: "#9bd94e"
  },
  {
    slug: "ori-and-the-will-of-the-wisps",
    title: "Ori and the Will of the Wisps",
    genre: "Platformer",
    description:
      "เกมแอ็กชันแพลตฟอร์มภาพสวยมาก เล่นลื่นและเน้นการสำรวจเนื้อเรื่อง",
    trailerUrl: "https://www.youtube.com/embed/2kPSl2vyu2Y",
    tags: ["story", "chill", "single-player", "beautiful", "indie"],
    whyYouWillLikeThis: [
      "งานภาพและเสียงคุณภาพสูง",
      "เนื้อเรื่องกินใจ",
      "เหมาะกับคนชอบสำรวจและแพลตฟอร์ม"
    ],
    minRequirements: ["CPU i5 class", "RAM 8GB", "GPU GTX 950"],
    playTime: "Medium",
    difficulty: "Medium",
    coOp: false,
    multiplayer: false,
    controllerSupport: true,
    status: "stable",
    rating: 9.4,
    popularScore: 80,
    addedAt: "2024-02-10",
    accent: "#59daa3"
  },
  {
    slug: "lies-of-p",
    title: "Lies of P",
    genre: "RPG",
    description:
      "แอ็กชัน RPG สายท้าทาย โทนเข้ม เน้นจังหวะต่อสู้และการอ่านศัตรู",
    trailerUrl: "https://www.youtube.com/embed/kXZoKdr-xeo",
    tags: ["hard", "story", "soulslike", "leaving soon", "single-player"],
    whyYouWillLikeThis: [
      "เหมาะกับคนชอบความท้าทาย",
      "งานภาพและบรรยากาศแข็งแรง",
      "ระบบต่อสู้มีความลึก"
    ],
    minRequirements: ["CPU i5 class", "RAM 8GB", "GPU GTX 960"],
    playTime: "Long",
    difficulty: "Hard",
    coOp: false,
    multiplayer: false,
    controllerSupport: true,
    status: "leavingSoon",
    rating: 8.1,
    popularScore: 75,
    addedAt: "2023-12-01",
    accent: "#ff9f5a"
  },
  {
    slug: "cocoon",
    title: "COCOON",
    genre: "Puzzle",
    description: "เกมพัซเซิลอินดี้ที่ดีไซน์ฉลาด เล่นสั้นแต่คุณภาพสูงมาก",
    trailerUrl: "https://www.youtube.com/embed/QN8zR8J0Q3o",
    tags: ["puzzle", "chill", "short", "indie", "single-player"],
    whyYouWillLikeThis: [
      "พัซเซิลเนียนและมีจังหวะพอดี",
      "เล่นจบได้ในเวลาสั้น",
      "เหมาะกับวันที่อยากเล่นชิล"
    ],
    minRequirements: ["CPU dual-core", "RAM 8GB", "GPU GTX 770"],
    playTime: "Short",
    difficulty: "Easy",
    coOp: false,
    multiplayer: false,
    controllerSupport: true,
    status: "stable",
    rating: 8.9,
    popularScore: 72,
    addedAt: "2024-10-06",
    accent: "#67c9b7"
  },
  {
    slug: "party-animals",
    title: "Party Animals",
    genre: "Party",
    description:
      "เกมปาร์ตี้เล่นกับเพื่อน จบไว สนุกไว เหมาะกับคืน co-op weekend",
    trailerUrl: "https://www.youtube.com/embed/PL4p5N7m-lQ",
    tags: ["new", "co-op", "multiplayer", "friends", "chill"],
    whyYouWillLikeThis: [
      "เล่นกับเพื่อนได้ทันที",
      "แมตช์สั้น เหมาะกับเวลาน้อย",
      "เหมาะกับคอนเทนต์แนวเฮฮา"
    ],
    minRequirements: ["CPU i3 class", "RAM 8GB", "GPU GTX 750 Ti"],
    playTime: "Short",
    difficulty: "Easy",
    coOp: true,
    multiplayer: true,
    controllerSupport: true,
    status: "new",
    rating: 8,
    popularScore: 86,
    addedAt: "2025-10-20",
    accent: "#7dda61"
  },
  {
    slug: "gears-5",
    title: "Gears 5",
    genre: "Shooter",
    description:
      "เกมยิงมุมมองบุคคลที่สาม เน้น co-op และโหมดแคมเปญเข้มข้น",
    trailerUrl: "https://www.youtube.com/embed/oFUYk4vR1Fc",
    tags: ["co-op", "story", "friends", "cover shooter", "leaving soon"],
    whyYouWillLikeThis: [
      "เล่น co-op แคมเปญได้สนุก",
      "จังหวะยิงมันและมีทีมเพลย์",
      "เหมาะกับสายแอ็กชันจริงจัง"
    ],
    minRequirements: ["CPU i5 class", "RAM 8GB", "GPU GTX 970"],
    playTime: "Medium",
    difficulty: "Medium",
    coOp: true,
    multiplayer: true,
    controllerSupport: true,
    status: "leavingSoon",
    rating: 8.2,
    popularScore: 78,
    addedAt: "2023-11-02",
    accent: "#ffc26f"
  },
  {
    slug: "tunic",
    title: "TUNIC",
    genre: "Adventure",
    description:
      "แอ็กชันผจญภัยอินดี้ที่มีปริศนาและการสำรวจสูง เหมาะกับคนชอบเกมคิด",
    trailerUrl: "https://www.youtube.com/embed/Q5XpgTO7YN0",
    tags: ["indie", "hard", "puzzle", "story", "single-player"],
    whyYouWillLikeThis: [
      "เกมไม่บอกตรง ๆ ทำให้ค้นพบด้วยตัวเอง",
      "บอสสู้สนุกและท้าทาย",
      "โลกเกมน่าสำรวจมาก"
    ],
    minRequirements: ["CPU i5 class", "RAM 8GB", "GPU GTX 660 Ti"],
    playTime: "Medium",
    difficulty: "Hard",
    coOp: false,
    multiplayer: false,
    controllerSupport: true,
    status: "stable",
    rating: 8.7,
    popularScore: 68,
    addedAt: "2024-06-25",
    accent: "#6fe08c"
  },
  {
    slug: "pentiment",
    title: "Pentiment",
    genre: "Narrative",
    description:
      "เกมเล่าเรื่องสืบสวนในยุคประวัติศาสตร์ เหมาะกับคนชอบเนื้อเรื่องและตัวเลือก",
    trailerUrl: "https://www.youtube.com/embed/OlM1uJ3nA6Y",
    tags: ["story", "chill", "single-player", "historical", "indie"],
    whyYouWillLikeThis: [
      "เนื้อเรื่องและบทสนทนาแข็งแรง",
      "บรรยากาศศิลป์ชัดและไม่ซ้ำใคร",
      "เหมาะกับการเล่นแบบค่อย ๆ ซึมซับ"
    ],
    minRequirements: ["CPU dual-core", "RAM 8GB", "GPU integrated+"],
    playTime: "Medium",
    difficulty: "Easy",
    coOp: false,
    multiplayer: false,
    controllerSupport: true,
    status: "stable",
    rating: 8.4,
    popularScore: 60,
    addedAt: "2024-05-14",
    accent: "#89d676"
  },
  {
    slug: "dead-cells",
    title: "Dead Cells",
    genre: "Roguelite",
    description:
      "แอ็กชัน 2D เล่นสั้นได้หลายรอบ ระบบบิลด์หลากหลายและท้าทาย",
    trailerUrl: "https://www.youtube.com/embed/gX4cGcwmdsY",
    tags: ["hard", "short", "action", "indie", "single-player"],
    whyYouWillLikeThis: [
      "เล่นรอบสั้น เหมาะกับเวลาน้อย",
      "ระบบอัปเกรดและอาวุธหลากหลาย",
      "เล่นซ้ำได้เรื่อย ๆ"
    ],
    minRequirements: ["CPU dual-core", "RAM 4GB", "GPU 1GB VRAM"],
    playTime: "Short",
    difficulty: "Hard",
    coOp: false,
    multiplayer: false,
    controllerSupport: true,
    status: "stable",
    rating: 9.1,
    popularScore: 83,
    addedAt: "2024-12-04",
    accent: "#47c6b9"
  },
  {
    slug: "minecraft-dungeons",
    title: "Minecraft Dungeons",
    genre: "Action RPG",
    description:
      "เกมดันเจียนสไตล์เบา ๆ เล่นฟรีกับเพื่อนได้ เหมาะกับสายชิลและครอบครัว",
    trailerUrl: "https://www.youtube.com/embed/076mjMOL6R8",
    tags: ["co-op", "multiplayer", "chill", "loot", "friends"],
    whyYouWillLikeThis: [
      "เข้าถึงง่าย เรียนรู้ง่าย",
      "เล่น co-op ได้ทั้งมือใหม่และมือเก๋า",
      "รอบเล่นไม่ยาวเกินไป"
    ],
    minRequirements: ["CPU i5 class", "RAM 8GB", "GPU GTX 660"],
    playTime: "Medium",
    difficulty: "Easy",
    coOp: true,
    multiplayer: true,
    controllerSupport: true,
    status: "stable",
    rating: 8,
    popularScore: 77,
    addedAt: "2024-01-11",
    accent: "#77d04f"
  }
];

export const curatedCollections: CuratedCollections = {
  recentlyAdded: ["palworld", "persona-3-reload", "party-animals", "dead-cells"],
  leavingSoon: ["lies-of-p", "gears-5"],
  editorPicks: [
    "forza-horizon-5",
    "ori-and-the-will-of-the-wisps",
    "cocoon",
    "hi-fi-rush"
  ],
  coOpWeekend: ["sea-of-thieves", "grounded", "minecraft-dungeons", "party-animals"]
};

export function findGameBySlug(slug: string): Game | undefined {
  return gameCatalog.find((game) => game.slug === slug);
}
