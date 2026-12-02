// 作品集数据（双语）。5 大板块 → 点击展开作品详情。
// 纯数据驱动：增删板块 / 作品只改本文件，Works.jsx 仅负责渲染。
//
// 板块字段：
//   id        唯一标识（用于 framer layoutId 共享元素动画）
//   no        编号 '01'…'05'
//   title     板块标题
//   tagline   索引行右侧一句话
//   items[]   扁平作品列表：{ name, meta?, tags?, link? }
//             点击 item 弹出全屏详情，可补充可选媒体/文案字段：
//             { image?, video?, year?, desc? }（缺省时媒体用占位、简介回退 meta/标签）
//   groups[]  分组作品（与 items 二选一）：{ heading, items: string[] }
//   awards[]  奖项 chip（可选）
//   footer    底部技术/备注一行（可选）

export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
  link?: string
  slug?: string
}

export interface WorkGroup {
  heading: string
  items: string[]
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  items?: WorkListItem[]
  groups?: WorkGroup[]
  awards?: string[]
  footer?: string
  gallery?: string[] // Reelix: a strip of stills shown on the card
  slots?: number // Reelix: empty frames waiting for Danney's pictures
}

export interface WorksLang {
  title: string
  closeLabel: string
  openLabel: string
  hint: string
  awardsLabel: string
  visitLabel: string
  detailPlaceholder: string
  phImageLabel: string
  phButtonLabel: string
  countLabel: (n: number) => string
  sections: WorkSection[]
}

// Reelix: Danney's sections. Lines marked for him to write are placeholders, not facts.
const EN: WorksLang = {
    title: 'Works',
    closeLabel: 'Back',
    openLabel: 'Explore',
    hint: 'Keep scrolling',
    awardsLabel: 'Awards',
    visitLabel: 'Open',
    detailPlaceholder: 'Every week I run sessions where people bring an idea and leave with a film.',
    phImageLabel: 'Picture or clip',
    phButtonLabel: 'Link',
    countLabel: (n: number) => `${n} pieces`,
    sections: [
      {
        id: 'dragon',
        no: '01',
        title: 'A dragon film with my kids',
        tagline: 'I tried to make a dragon movie in one day',
        // Danney: swap in photos with the kids — these are stills from the film and the set.
        gallery: ['works/bts/t36.jpg', 'works/bts/board.jpg', 'bg/f277.5.jpg'].map((n) => `${import.meta.env.BASE_URL}${n}`),
        slots: 0,
        items: [{ name: 'Watch the film', meta: 'YouTube', slug: 'dragon-film' }],
      },
      {
        id: 'staging',
        no: '02',
        title: 'Visual staging',
        tagline: 'Visual director · Hello America',
        // Danney: "I need his clear face, and we can use one of his video thumbnails" — Đức Phúc's biggest video
        // (Hết Thương Cạn Nhớ, 172M views on his official channel, checked 2026-12-02), him live on our wall, backstage.
        gallery: ['stage', 'dp-first-day', 'singers'].map((n) => `${import.meta.env.BASE_URL}works/staging/${n}.jpg`),
        items: [{ name: 'My sister and I put AI art on a 110-ft wall in Vegas', meta: 'YouTube', slug: 'staging' }],
      },
      {
        id: 'coaching',
        no: '03',
        title: 'Coaching',
        tagline: "Inside Jake's community and the Higgsfield community",
        // Danney's picks (2, 4, 1): the full Vibe Film room, the lesson he presents, him with two students.
        // Other people's names and the note-taker tiles are blurred.
        gallery: ['room', 'lesson', 'trio'].map((n) => `${import.meta.env.BASE_URL}works/coaching/${n}.jpg`),
        items: [{ name: 'Coaching sessions', meta: 'Community' }],
      },
    ],
  }

export const WORKS: Record<'zh' | 'en', WorksLang> = { en: EN, zh: EN }

export const SECTION_COVERS: Record<string, string> = {
  dragon: `${import.meta.env.BASE_URL}works/bts/kids.jpg`, // AI picture of Danney with Jason and Kayden (Seedream 5.0 Pro, job d992ced0, refs = their saved characters)
  staging: `${import.meta.env.BASE_URL}works/staging/dp-thumb.jpg`,
  coaching: `${import.meta.env.BASE_URL}works/coaching/c2520.jpg`,
}

// 统计一个板块的作品数（items 或 groups 求和），用于索引行 hover 显示
export function sectionCount(section: WorkSection): number {
  if (section.items) return section.items.length
  if (section.groups) return section.groups.reduce((n, g) => n + g.items.length, 0)
  return 0
}
