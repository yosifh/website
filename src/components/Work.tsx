import { forwardRef, useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpLeft, ChevronDown, X } from "lucide-react";
import { projects, type Project } from "@/data";

/**
 * معرض الأعمال: شبكة مضغوطة (عمودان حتى على الهاتف)، وتفاصيل كل مشروع
 * تُفتح في نافذة بدل أن تطيل البطاقة. الحركة: انتقال مشترك للصورة بين
 * البطاقة والنافذة، وإعادة ترتيب سلسة عند تغيير الفلتر، وميلان خفيف عند المرور.
 */

const EASE = [0.22, 1, 0.36, 1] as const;
const PAGE = 12;

type FilterKey = "all" | "apps" | "platforms" | "sites";

const FILTERS: { key: FilterKey; label: string; test: (p: Project) => boolean }[] = [
  { key: "all", label: "الكل", test: () => true },
  { key: "apps", label: "تطبيقات", test: (p) => p.category.includes("تطبيق") },
  {
    key: "platforms",
    label: "منصات وأنظمة",
    test: (p) => /منصة|نظام|SaaS|أداة|لوحة/.test(p.category),
  },
  { key: "sites", label: "مواقع", test: (p) => /موقع|مواقع/.test(p.category) },
];

const TiltCard = forwardRef<HTMLElement, {
  project: Project;
  index: number;
  onOpen: (p: Project) => void;
}>(function TiltCard({ project, index, onOpen }, forwarded) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const setRef = (el: HTMLElement | null) => {
    ref.current = el;
    if (typeof forwarded === "function") forwarded(el);
    else if (forwarded) forwarded.current = el;
  };
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [5, -5]), { stiffness: 220, damping: 22 });
  const ry = useSpring(useTransform(mx, [0, 1], [-6, 6]), { stiffness: 220, damping: 22 });
  const glowX = useTransform(mx, (v) => `${v * 100}%`);
  const glowY = useTransform(my, (v) => `${v * 100}%`);

  const onMove = (e: React.PointerEvent) => {
    if (reduced || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.article
      ref={setRef}
      layout={!reduced}
      className={`work-card${project.featured ? " work-card-featured" : ""}`}
      initial={reduced ? false : { opacity: 0, y: 34, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduced ? undefined : { opacity: 0, scale: 0.92, transition: { duration: 0.22 } }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.07, ease: EASE, layout: { duration: 0.5, ease: EASE } }}
      style={reduced ? undefined : { rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <button
        type="button"
        className="work-hit"
        onClick={() => onOpen(project)}
        aria-label={`تفاصيل ${project.title}`}
      >
        <motion.div layoutId={reduced ? undefined : `cover-${project.slug}`} className={`work-cover cover-${project.fit}`}>
          <img src={project.image} alt={project.imageAlt} loading="lazy" />
          <span className="work-shine" aria-hidden="true" />
        </motion.div>
        <span className={`status-pill status-${project.tone}`}>{project.status}</span>

        <div className="work-body">
          <span className="work-client">{project.client}</span>
          <h3>{project.title}</h3>
          <p className="work-desc">{project.description}</p>
          <div className="work-foot">
            <span className="work-cat">{project.category}</span>
            <span className="work-more">
              التفاصيل <ArrowUpLeft size={15} />
            </span>
          </div>
        </div>
        {!reduced && (
          <motion.span
            className="work-glow"
            aria-hidden="true"
            style={{ "--gx": glowX, "--gy": glowY } as unknown as React.CSSProperties}
          />
        )}
      </button>
    </motion.article>
  );
});

function ProjectSheet({ project, onClose }: { project: Project; onClose: () => void }) {
  const reduced = useReducedMotion();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      className="sheet-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      <motion.div
        className="sheet"
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        onClick={(e) => e.stopPropagation()}
        initial={reduced ? false : { y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={reduced ? undefined : { y: 60, opacity: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 30 }}
      >
        <button type="button" className="sheet-close" onClick={onClose} aria-label="إغلاق">
          <X size={20} />
        </button>
        <motion.div layoutId={reduced ? undefined : `cover-${project.slug}`} className={`sheet-cover cover-${project.fit}`}>
          <img src={project.image} alt={project.imageAlt} />
        </motion.div>
        <motion.div
          className="sheet-body"
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.4, ease: EASE }}
        >
          <div className="sheet-top">
            <span className={`status-pill status-${project.tone} static`}>{project.status}</span>
            <span className="work-cat">{project.category}</span>
          </div>
          <span className="work-client">{project.client}</span>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <div className="project-tags">
            {project.tags.map((tag) => (
              <span className="tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
          {project.href ? (
            <a href={project.href} className="btn btn-primary sheet-cta" target="_blank" rel="noreferrer">
              {project.linkLabel ?? "زُر المشروع"} <ArrowUpLeft size={18} />
            </a>
          ) : (
            <span className="project-note">عرض خاص عند الطلب</span>
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function Work() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState<Project | null>(null);
  const reduced = useReducedMotion();

  const counts = useMemo(
    () => Object.fromEntries(FILTERS.map((f) => [f.key, projects.filter(f.test).length])),
    [],
  );
  const list = projects.filter(FILTERS.find((f) => f.key === filter)!.test);
  const shown = expanded ? list : list.slice(0, PAGE);

  return (
    <LayoutGroup>
      <div className="work-filter" role="tablist" aria-label="تصفية الأعمال">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            role="tab"
            aria-selected={filter === f.key}
            className={`work-tab${filter === f.key ? " active" : ""}`}
            onClick={() => {
              setFilter(f.key);
              setExpanded(false);
            }}
          >
            {filter === f.key && !reduced && (
              <motion.span layoutId="tab-bg" className="work-tab-bg" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
            )}
            <span className="work-tab-label">
              {f.label} <small>{counts[f.key]}</small>
            </span>
          </button>
        ))}
      </div>

      <motion.div layout={!reduced} className="work-grid">
        <AnimatePresence mode="popLayout">
          {shown.map((project, index) => (
            <TiltCard key={project.slug} project={project} index={index} onOpen={setOpen} />
          ))}
        </AnimatePresence>
      </motion.div>

      {list.length > PAGE && (
        <div className="work-more-row">
          <motion.button
            type="button"
            className="btn btn-ghost work-expand"
            onClick={() => setExpanded((v) => !v)}
            whileTap={{ scale: 0.96 }}
          >
            {expanded ? "عرض أقل" : `عرض كل الأعمال (${list.length})`}
            <ChevronDown size={18} style={{ transform: expanded ? "rotate(180deg)" : undefined, transition: "transform .3s" }} />
          </motion.button>
        </div>
      )}

      <AnimatePresence>{open && <ProjectSheet project={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </LayoutGroup>
  );
}
