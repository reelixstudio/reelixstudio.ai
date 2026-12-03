import { motion } from 'framer-motion'
import { FOCUS_POINTS } from '../data/focusPoints'

// 履历数据（双语）。英文为译稿，可按需润色。
interface ResumeGroup {
  heading?: string
  logo?: string
  logoImg?: string
  sub?: string
  link?: string
  items?: string[]
  links?: { id: string; label: string; href: string }[]
}
interface ResumeEntry {
  period: string
  place: string
  role?: string
  logo?: { src: string; alt: string }
  points?: string[]
  groups?: ResumeGroup[]
}
// Reelix: one entry per sticker on the figure, in the same order as focus-1…focus-6.
// Lines picked by Danney 2026-12-02 (he chose to name Paramount+). No dates yet.
const EN_RESUME = {
  title: 'Résumé',
  entries: [
    { period: 'Self-taught', place: 'Developer → Paramount+', role: 'Taught myself to code, then shipped at Paramount+', points: ['Taught myself to code at night, and now I build for millions of viewers at Paramount+.'] },
    { period: 'Design', place: 'Designer', role: 'The eye before the camera', points: ['Designed apps and brands before I ever picked up a camera, so every frame starts as a layout.'] },
    { period: 'Business', place: 'Business owner · Reelix Studio LLC', role: 'Running my own company', points: ['Started Reelix Studio LLC to make films and the tools to make them.'] },
    { period: 'Teaching', place: 'Coach · Lyceum', role: 'Coaching people to make with AI', points: ['Every week I run sessions where people bring an idea and leave with a film.'] },
    { period: 'On air', place: 'Higgsfield podcast', role: 'Talking AI filmmaking', points: ['Went on the Higgsfield podcast to talk about making films with AI and my kids.'] },
    { period: 'Now', place: 'Reelix Studio', role: 'Founder · AI visual staging director', points: ['Films made with AI, and the room I built to make them in.'],
      groups: [
        { heading: 'Reelix Studio', link: 'https://reelixstudio.ai/', sub: 'reelixstudio.ai' },
        { heading: 'Open the Room', link: 'https://room.reelixstudio.ai', sub: 'room.reelixstudio.ai' },
        { heading: 'YouTube', link: 'https://www.youtube.com/@danney.imagines', sub: '@danney.imagines' },
        { heading: 'Email', link: 'mailto:hi@reelixstudio.ai', sub: 'hi@reelixstudio.ai' },
      ] },
  ] as ResumeEntry[],
}
const RESUME: Record<'en' | 'zh', { title: string; entries: ResumeEntry[] }> = { en: EN_RESUME, zh: EN_RESUME }

// 履历条目依次对应 glb 里的聚焦锚点（相机停靠点），顺序须与 entries 一致。
// 名单是唯一真源，见 data/focusPoints.ts（Scene.tsx 也从那里取）。
const POINT_ORDER = FOCUS_POINTS

const EASE = [0.22, 1, 0.36, 1]
const containerV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
}
const itemV = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
}

function Group({ group }: { group: ResumeGroup }) {
  const heading =
    group.link ? (
      <a className="about-link" href={group.link} target="_blank" rel="noopener noreferrer">
        {group.heading}
      </a>
    ) : (
      <span>{group.heading}</span>
    )

  return (
    <motion.div className="tl-group" variants={itemV}>
      <div className="tl-group-head">
        {group.logoImg && (
          <span className="tl-group-logo">
            <img src={group.logoImg} alt={group.heading || ''} loading="lazy" />
          </span>
        )}
        {heading}
        {group.sub && <span className="tl-group-sub">{group.sub}</span>}
      </div>
      {group.items && (
        <ul className="tl-points">
          {group.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      )}
          </motion.div>
  )
}

function Entry({ entry, index }: { entry: ResumeEntry; index: number }) {
  return (
    <motion.div
      className="tl-entry"
      data-point={POINT_ORDER[index]}
      variants={containerV}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
    >
      <motion.span className="tl-dot" variants={itemV} aria-hidden="true" />
      {/* tl-body 包住文字内容（点保持在外做时间轴标记）：移动端可给它加卡片衬底，
          且它紧贴内容高度，不含 tl-entry 用于排布的大 padding。
          用普通 div（非 motion）：framer 变体经 React context 穿透它，叶子元素仍是
          tl-entry 的直接 stagger 子级，入场动画与包裹前完全一致。 */}
      <div className="tl-body">
        <motion.div className="tl-period" variants={itemV}>
          {entry.period}
        </motion.div>
        <motion.div className="tl-head" variants={itemV}>
          {entry.logo && (
            <span className="tl-logo-chip">
              <img src={entry.logo.src} alt={entry.logo.alt} loading="lazy" />
            </span>
          )}
          <h3 className="tl-place">{entry.place}</h3>
        </motion.div>
        {entry.role && (
          <motion.div className="tl-role" variants={itemV}>
            {entry.role}
          </motion.div>
        )}
        {entry.points && (
          <motion.ul className="tl-points" variants={itemV}>
            {entry.points.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </motion.ul>
        )}
        {entry.groups && entry.groups.map((g, i) => <Group key={i} group={g} />)}
      </div>
    </motion.div>
  )
}

export default function Resume({ lang }: { lang: 'en' | 'zh' }) {
  const data = RESUME[lang]
  return (
    <section className="resume" lang={lang}>
      <motion.h2
        className="resume-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {data.title}
      </motion.h2>
      <div className="timeline">
        {data.entries.map((e, i) => (
          <Entry key={i} entry={e} index={i} />
        ))}
      </div>
    </section>
  )
}
