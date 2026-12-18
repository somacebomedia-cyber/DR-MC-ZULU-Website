"use client";
/* Signal-led outbound hero: a crowd walks past, a buying signal pops over one
   person, an AI first line is typed, an email flies along an arc, and the reply
   comes back. Port of the Reachable hero (Open Peeps crowd + canvas beams). */
import { useEffect, useRef, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { animate, stagger } from "motion";

/* Open Peeps (CC0) crowd + logo, served from a public bucket */
const ASSET = (id: string) =>
  `https://wbarljqnwyapytycfglm.supabase.co/storage/v1/object/public/canvas_assets/c5b084d7-d978-4942-8775-19c92226e9c1/${id}.svg`;
const LOGO = ASSET("7be04170-e14f-416c-860b-0a96c13fb164");
const MARK = ASSET("409b2de1-6b00-4a67-bb3c-1c822ec6ce82");
const PEEPS = [
  "/assets/peeps/peep-1-smiling.svg",
  ASSET("9df39fca-20db-4273-bf7e-488d04a13321"),
  ASSET("3c8ee64a-67b3-4a2c-84d5-c665c725e7c5"),
  ASSET("3ccafa92-f479-4885-a6fb-0af92993b7f6"),
  ASSET("735686b6-9bd5-4ab1-9fe6-59c50b5e2eb0"),
  ASSET("3f775475-8920-4f55-b7c1-16bf192a0b1f"),
  ASSET("b56ceaf5-7fb3-40a2-bb1a-d41c547c71ca"),
  ASSET("4bd0452d-b321-4488-b57a-0c52dc73ceb1"),
  ASSET("5d3553c5-a46f-4238-bcb5-02ff60b0f907"),
  ASSET("6669baf9-e6d8-476b-abd4-e3d52517aee8"),
  ASSET("2a2fffcb-9e4e-4610-a2ec-c2c334e29001"),
  ASSET("742a5c0b-c77f-4ab3-96eb-dbca387f5ff8"),
  ASSET("da0b3073-d6fd-46d2-a1f6-747fbfedf2b1"),
  ASSET("d9738cd5-9685-47c4-9eab-e004c4d83776"),
  ASSET("706557e0-8408-4b07-bcab-2968cf4c493e"),
  ASSET("45a054f3-181d-4746-983d-12be5078e2f0"),
  "/assets/peeps/peep-95-smiling.svg",
  ASSET("6a165ed6-e6e5-4695-9aff-bd2cd51c4b1e"),
  ASSET("c5d7e55b-3899-4297-8632-a5f6a186ac05"),
  "/assets/peeps/peep-104-smiling.svg",
];

export type Reach = {
  tag: string;
  tc: "caution" | "route" | "plain";
  signal: string;
  lab: string;
  line: string;
  rtag: string;
  rc: "caution" | "route" | "plain";
  reply: string;
};

const DEFAULT_DATA: Reach[] = [
  {
    tag: "Hiring",
    tc: "caution",
    signal: "Linear is hiring 4 Account Executives",
    lab: "AI · First line",
    line: "Saw you’re adding four AEs this quarter —",
    rtag: "Interested",
    rc: "route",
    reply: "Timing is good — can you do Thursday at 2pm?",
  },
  {
    tag: "Visitor",
    tc: "route",
    signal: "Someone from Ramp viewed /pricing 3×",
    lab: "AI · First line",
    line: "Noticed the team has been comparing plans —",
    rtag: "Question",
    rc: "plain",
    reply: "What does pricing look like for 3 seats?",
  },
  {
    tag: "Funding",
    tc: "caution",
    signal: "Attio raised a $52M Series B",
    lab: "AI · Why now",
    line: "Fresh Series B, first SDRs",
    rtag: "Referral",
    rc: "caution",
    reply: "Please reach out to our Head of Growth",
  },
  {
    tag: "Hiring",
    tc: "caution",
    signal: "Figma is hiring 24 Account Executives",
    lab: "Step 1 · Email",
    line: "Figma’s new AEs",
    rtag: "Interested",
    rc: "route",
    reply: "Can we do a demo next Tuesday?",
  },
];

const CSS = `.rch{--base:#f5f9f4;--c1:#b5d98c;--c2:#8cc5a6;--c3:#c6e4f1;--c4:#eef5e2;--ac:46,125,91;--route2:#256b4c;--tint:#e6f1eb;--rline:#cfe4d8;--route:rgb(var(--ac));--panel:#fff;--ink:#37352f;--ink2:#504e49;--muted:#6b6a65}
.rch,.rch *{box-sizing:border-box}
.rch{position:relative;display:flex;flex-direction:column;width:100%;min-height:900px;overflow:hidden;background:var(--base);color:var(--ink);font-family:"Plus Jakarta Sans",ui-sans-serif,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.rch.rch-compact{min-height:min(860px, calc(100svh - 64px))}
.rch a{color:inherit;text-decoration:none}
.rch .bg{position:absolute;inset:0;overflow:hidden;background:var(--base)}
.rch .bg i{position:absolute;border-radius:50%;filter:blur(80px);opacity:.18;will-change:transform}
.rch .b1{left:-14%;top:48%;width:58%;height:84%;background:var(--c1);animation:rch-d1 24s ease-in-out infinite alternate}
.rch .b2{left:24%;top:58%;width:54%;height:76%;background:var(--c2);animation:rch-d2 28s ease-in-out infinite alternate}
.rch .b3{right:-16%;top:42%;width:56%;height:88%;background:var(--c3);animation:rch-d3 26s ease-in-out infinite alternate}
.rch .b4{left:52%;top:52%;width:26%;height:36%;background:var(--c4);animation:rch-d2 20s ease-in-out infinite alternate-reverse}
.rch .dome{position:absolute;left:-28%;right:-28%;top:-52%;height:112%;border-radius:50%;background:radial-gradient(closest-side,#fff 64%,rgba(255,255,255,.86) 78%,rgba(255,255,255,0) 100%)}
.rch .grain{position:absolute;inset:0;width:100%;height:100%;opacity:.06}
@keyframes rch-d1{to{transform:translate(9%,-7%) scale(1.08)}}
@keyframes rch-d2{to{transform:translate(-8%,-5%) scale(1.1)}}
@keyframes rch-d3{to{transform:translate(-7%,6%) scale(1.06)}}
.rch .fx{position:absolute;z-index:3;left:0;top:0;width:100%;height:100%;pointer-events:none}
.rch .nav{position:absolute;z-index:10;top:0;left:0;right:0;height:72px}
.rch .nav .in{max-width:1240px;height:100%;margin:0 auto;padding:0 24px;display:flex;align-items:center;justify-content:space-between}
.rch .brand{display:inline-flex;align-items:center;gap:8px;font-size:21px;font-weight:700;letter-spacing:-.02em}
.rch .brand img{width:25px;height:28px;display:block}
.rch .links{display:flex;gap:34px;font-size:14.5px;color:var(--ink2)}
.rch .links a{opacity:.8;transition:opacity .2s}
.rch .links a:hover{opacity:1}
.rch .acts{display:flex;align-items:center;gap:6px}
.rch .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:40px;padding:0 16px;border-radius:14px;border:1px solid rgba(24,34,58,.1);background:rgba(255,255,255,.78);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);color:var(--ink);font-size:14.5px;font-weight:500;box-shadow:0 8px 20px -14px rgba(24,34,58,.18);transition:background .2s,border-color .2s,transform .35s cubic-bezier(.3,1.6,.5,1),box-shadow .3s}
.rch .btn:hover{background:#fff;border-color:rgba(var(--ac),.32);transform:translateY(-1px);box-shadow:0 12px 24px -14px rgba(var(--ac),.26)}
.rch .btn.ghost{border-color:transparent;background:transparent;-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:none}
.rch .btn.pri{border-color:transparent;background:var(--route);color:#fff;box-shadow:inset 0 1px 0 rgba(255,255,255,.28),0 10px 24px -10px rgba(var(--ac),.75)}
.rch .btn.pri:hover{background:var(--route2);transform:translateY(-1px);box-shadow:inset 0 1px 0 rgba(255,255,255,.28),0 16px 30px -10px rgba(var(--ac),.8)}
.rch .hero{position:relative;z-index:6;width:100%;padding:92px 20px 0;text-align:center}
.rch.rch-compact .hero{padding-top:44px}
.rch .kick{display:inline-flex;align-items:center;gap:10px;font-size:12px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--ink2)}
.rch .kick i{width:6px;height:6px;border-radius:50%;background:var(--route);box-shadow:0 0 0 4px rgba(var(--ac),.16);flex-shrink:0}
.rch h1{margin:16px auto 0;max-width:1100px;font-family:"Source Serif 4",ui-serif,Georgia,serif;font-size:clamp(36px,5.1vw,74px);line-height:1.06;letter-spacing:-0.03em;font-weight:400}
.rch h1 .w{display:inline-block}
.rch h1 em{font-style:italic;color:var(--route)}
.rch .ph{position:relative;white-space:nowrap}
.rch .ph::after{content:"";position:absolute;z-index:-1;left:-.04em;right:-.04em;bottom:.09em;height:.3em;border-radius:.08em;background:var(--rline);transform:scaleX(0);transform-origin:0 50%;opacity:0}
.rch .ph.hit::after{animation:rch-mark 1.8s cubic-bezier(.5,0,.2,1)}
.rch .ph.lit::after{transform:none;opacity:1}
@keyframes rch-mark{0%{transform:scaleX(0);opacity:1}28%{transform:scaleX(1);opacity:1}76%{transform:scaleX(1);opacity:1}100%{transform:scaleX(1);opacity:0}}
.rch .lead{max-width:760px;margin:18px auto 0;font-size:clamp(15px,1.45vw,18px);line-height:1.6;color:var(--muted)}
.rch .ctas{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:22px}
.rch .ctas .btn{height:48px;padding:0 22px;border-radius:14px;font-size:15.5px;font-weight:600}
.rch .beacon{position:relative;z-index:5;width:60px;height:60px;margin:28px auto 0;flex-shrink:0}
.rch .btile{width:100%;height:100%;border-radius:18px;background:var(--route);display:grid;place-items:center;box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 0 0 6px rgba(255,255,255,.6),0 0 0 7px rgba(var(--ac),.16),0 18px 34px -12px rgba(var(--ac),.75)}
.rch .btile img{width:27px;height:31px;display:block}
.rch .compose{position:relative;z-index:5;width:0;height:30px;margin:14px auto 0;pointer-events:none;flex-shrink:0}
.rch .cen{position:absolute;left:0;top:0;transform:translateX(-50%);width:max-content;max-width:calc(100vw - 24px)}
.rch .cbox{display:flex;align-items:center;gap:8px;height:30px;padding:0 13px 0 5px;border-radius:999px;background:rgba(255,255,255,.92);border:1px solid rgba(55,53,47,.08);box-shadow:0 14px 30px -14px rgba(30,40,35,.4);font-size:13px;white-space:nowrap;transform:scale(0);transform-origin:50% 0}
.rch .cbox .lab{height:20px;padding:0 8px;border-radius:999px;background:var(--tint);color:var(--route2);font:500 11px/20px "JetBrains Mono",ui-monospace,monospace}
.rch .caret{width:1.5px;height:14px;margin-left:-6px;background:var(--route);animation:rch-blink 1s steps(1) infinite}
@keyframes rch-blink{50%{opacity:0}}
.rch .crowd{position:relative;z-index:2;width:100%;height:350px;margin-top:auto;padding-top:16px;pointer-events:none;flex-shrink:0}
.rch .pw{position:absolute;left:0}
.rch .pe{width:100%;height:100%;will-change:transform;transform-origin:50% 88%}
.rch .hp{position:relative;width:100%;height:100%}
.rch .pw img{display:block;width:100%;height:100%;transition:filter .45s,transform .5s cubic-bezier(.3,1.6,.5,1)}
.rch .ok{position:absolute;left:64%;top:8%;width:24px;height:24px;border-radius:50%;background:var(--route);box-shadow:0 0 0 2.5px #fff,0 6px 12px -4px rgba(var(--ac),.6);display:grid;place-items:center;transform:scale(0);transition:transform .45s cubic-bezier(.3,1.7,.5,1)}
.rch .ok svg{width:13px;height:13px}
.rch .pw.done .ok{transform:scale(1)}
.rch .tip{position:absolute;z-index:4;left:0;top:0;pointer-events:none;will-change:transform}
.rch .tip .cen{top:auto;bottom:0}
.rch .tbox{position:relative;display:flex;align-items:center;gap:8px;height:36px;padding:0 13px 0 7px;border-radius:12px;background:var(--panel);border:1px solid rgba(55,53,47,.08);box-shadow:0 18px 40px -16px rgba(30,40,35,.42),0 2px 6px -2px rgba(30,40,35,.12);font-size:13px;font-weight:600;white-space:nowrap;transform:scale(0);transform-origin:50% 100%}
.rch .tbox::after{content:"";position:absolute;left:50%;bottom:-5px;width:9px;height:9px;margin-left:-5px;background:var(--panel);border-right:1px solid rgba(55,53,47,.08);border-bottom:1px solid rgba(55,53,47,.08);transform:rotate(45deg)}
.rch .tbox.reply{font-weight:500}
.rch .tg{display:inline-flex;align-items:center;height:22px;padding:0 7px;border-radius:6px;font-size:12px;font-weight:500}
.rch .tg.caution{color:#7a5a12;background:#fbf3db}
.rch .tg.route{color:rgb(28,107,58);background:rgb(219,237,219)}
.rch .tg.plain{color:rgb(75,74,71);background:rgb(239,239,237)}
@media (max-width:768px){
  .rch .links{display:none}
  .rch .kick{font-size:10.5px;letter-spacing:.1em}
  .rch .ph{white-space:normal}
  .rch.rch-compact .hero{padding-top:28px}
  .rch .crowd{height:300px}
  .rch .tbox{font-size:12px;height:32px;padding:0 10px 0 6px}
}
@media (prefers-reduced-motion:reduce){.rch *{animation:none!important;transition:none!important}}`;

export interface ColdEmailCrowdHeroCta {
  label: string;
  href: string;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
}

export interface ColdEmailCrowdHeroProps {
  brand?: string;
  data?: Reach[];
  className?: string;
  showNav?: boolean;
  kicker?: string;
  headline?: ReactNode;
  lead?: string;
  primaryCta?: ColdEmailCrowdHeroCta;
  secondaryCta?: ColdEmailCrowdHeroCta;
  beaconContent?: ReactNode;
  replyIcon?: "envelope" | "whatsapp";
  style?: CSSProperties;
}

interface CrowdPerson {
  el: HTMLDivElement;
  pe: HTMLElement;
  hp: HTMLElement;
  img: HTMLImageElement;
  t: number;
  depth: number;
  w: number;
  h: number;
  dir: 1 | -1;
  speed: number;
  x: number;
  v: number;
  state: "walk" | "locked";
  reached: boolean;
  ph: number;
  f: number;
  bob: number;
  px: number;
}

interface ReachSlot {
  tip: HTMLDivElement;
  box: HTMLDivElement;
  p: CrowdPerson | null;
  d: Reach | null;
  t0: number;
  st: number;
  ly: number;
}

function setTipContent(
  box: HTMLDivElement,
  tagClass: Reach["tc"],
  tagText: string,
  bodyText: string,
  isReply: boolean
) {
  box.className = isReply ? "tbox reply" : "tbox";
  box.textContent = "";
  const span = document.createElement("span");
  span.className = `tg ${tagClass}`;
  span.textContent = tagText;
  box.appendChild(span);
  box.appendChild(document.createTextNode(isReply ? `“${bodyText}”` : bodyText));
}

export function ColdEmailCrowdHero({
  brand = "Reachable",
  data = DEFAULT_DATA,
  className = "",
  showNav = true,
  kicker = "Signal-led outbound · AI personalization",
  headline,
  lead = "Catch buying signals as they happen, write a human first line in seconds, and land replies from the people actually ready to talk.",
  primaryCta = { label: "Start free trial", href: "#start" },
  secondaryCta = { label: "Book a demo", href: "#demo" },
  beaconContent,
  replyIcon = "envelope",
  style,
}: ColdEmailCrowdHeroProps) {
  const ref = useRef<HTMLDivElement>(null);
  const dataRef = useRef<Reach[]>(data);
  dataRef.current = data;
  const replyIconRef = useRef<"envelope" | "whatsapp">(replyIcon);
  replyIconRef.current = replyIcon;

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const $ = (s: string) => root.querySelector(s) as HTMLElement | null;
    const frozen =
      !!navigator.webdriver || matchMedia("(prefers-reduced-motion: reduce)").matches;
    const A: typeof animate | null = frozen ? null : animate;

    let seed = frozen ? 11 : (Math.random() * 1e9) | 0;
    const rnd = () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const ease = (k: number) =>
      k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;

    const fx = $(".fx") as HTMLCanvasElement | null;
    const heroEl = $(".hero");
    const crowd = $(".crowd");
    const beaconEl = $(".beacon");
    const btile = $(".btile");
    const cbox = $(".cbox");
    const clab = $(".cbox .lab");
    const ctxt = $(".cbox .txt");
    if (!fx || !heroEl || !crowd || !beaconEl || !btile || !cbox || !clab || !ctxt) return;

    const ctx = fx.getContext("2d");
    if (!ctx) return;
    const g: CanvasRenderingContext2D = ctx;

    const dpr = Math.min(devicePixelRatio || 1, 2);
    let W = root.clientWidth;
    let H = root.clientHeight;
    let BX = W / 2;
    let BY = 444;
    let TOP = 540;
    let BH = 360;

    const size = () => {
      W = root.clientWidth;
      H = root.clientHeight;
      fx.width = W * dpr;
      fx.height = H * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      const rRect = root.getBoundingClientRect();
      const bRect = beaconEl.getBoundingClientRect();
      const cRect = crowd.getBoundingClientRect();
      BX = bRect.left - rRect.left + bRect.width / 2;
      BY = bRect.top - rRect.top + bRect.height / 2;
      TOP = cRect.top - rRect.top;
      BH = cRect.height || 350;
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(root);
    ro.observe(heroEl);
    document.fonts?.ready.then(size);

    /* Intro word stagger */
    const words = root.querySelectorAll("h1 .w");
    if (A && words.length > 0) {
      A(
        words,
        { opacity: [0, 1], y: [18, 0] },
        { delay: stagger(0.05), duration: 0.55, ease: [0.22, 1, 0.36, 1] }
      );
    }

    /* the accent comes from the theme, so the beams match the background */
    const AC = getComputedStyle(root).getPropertyValue("--ac").trim() || "46,125,91";
    const COL = `rgb(${AC})`;
    const al = (o: number) => `rgba(${AC},${o})`;

    /* the crowd: people nobody has a reason to email stay faded; farther away = lighter */
    const P: CrowdPerson[] = [];
    crowd.innerHTML = "";
    const fade = (p: CrowdPerson) =>
      `blur(${Math.max(0, (74 - p.t) * 0.045).toFixed(2)}px) contrast(${(
        0.36 +
        0.3 * p.depth
      ).toFixed(2)}) brightness(${(1 / (0.68 + 0.15 * p.depth)).toFixed(2)})`;

    function place(p: CrowdPerson, anywhere: boolean) {
      p.t = 31 + rnd() * 54;
      p.depth = (p.t - 31) / 54;
      p.w = 146 + (p.t - 31.8) * 2.62;
      p.h = p.w * 1.35;
      p.dir = rnd() < 0.5 ? 1 : -1;
      p.speed = 108 / (12 + rnd() * 26);
      p.x = anywhere ? -4 + rnd() * 108 : p.dir > 0 ? -10 : 110;
      p.v = 1;
      p.state = "walk";
      p.reached = false;
      p.ph = rnd() * 6.283;
      p.f = 1.5 + p.speed * 0.22;
      p.bob = 0;
      p.px = (p.x / 100) * W;
      p.el.className = "pw";
      p.el.style.cssText = `top:${p.t.toFixed(2)}%;width:${p.w.toFixed(
        1
      )}px;height:${p.h.toFixed(1)}px;z-index:${p.t | 0}`;
      p.img.src = PEEPS[(rnd() * PEEPS.length) | 0];
      p.img.style.filter = fade(p);
      p.img.style.transform = `scaleX(${p.dir})`;
    }

    const crowdCount = W < 640 ? 24 : 42;
    for (let i = 0; i < crowdCount; i++) {
      const el = document.createElement("div");
      el.innerHTML =
        '<div class="pe"><div class="hp"><img alt="" draggable="false" decoding="async"><i class="ok"><svg viewBox="0 0 24 24"><path fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></svg></i></div></div>';
      crowd.appendChild(el);
      const pe = el.firstChild as HTMLElement;
      const hp = pe.firstChild as HTMLElement;
      const img = el.querySelector("img") as HTMLImageElement;
      const p: CrowdPerson = {
        el,
        pe,
        hp,
        img,
        t: 50,
        depth: 0.5,
        w: 180,
        h: 243,
        dir: 1,
        speed: 4,
        x: 50,
        v: 1,
        state: "walk",
        reached: false,
        ph: 0,
        f: 2,
        bob: 0,
        px: W / 2,
      };
      place(p, true);
      P.push(p);
    }

    const head = (p: CrowdPerson): [number, number] => [
      p.px,
      TOP + (BH * p.t) / 100 - p.h / 2 + p.h * 0.3 + p.bob,
    ];

    /* three reaches can be in the air at once */
    const S: ReachSlot[] = [0, 1, 2].map(() => {
      const tip = document.createElement("div");
      tip.className = "tip";
      tip.innerHTML = '<div class="cen"><div class="tbox"></div></div>';
      root.appendChild(tip);
      const box = tip.querySelector(".tbox") as HTMLDivElement;
      return { tip, box, p: null, d: null, t0: 0, st: 0, ly: 0 };
    });

    let comp: ReachSlot | null = null;
    const pop = (el: HTMLElement, on: boolean) => {
      if (A) {
        A(
          el,
          { scale: on ? [0, 1] : [1, 0], opacity: on ? [0, 1] : [1, 0] },
          on
            ? { type: "spring", stiffness: 420, damping: 22 }
            : { duration: 0.2 }
        );
      } else {
        el.style.transform = `scale(${on ? 1 : 0})`;
        el.style.opacity = on ? "1" : "0";
      }
    };

    const flip = (s: ReachSlot) => {
      const d = s.d;
      if (!d) return;
      const set = () => setTipContent(s.box, d.rc, d.rtag, d.reply, true);
      if (A) {
        A(s.box, { rotateX: [0, 90] }, { duration: 0.14, ease: "easeIn" }).then(
          () => {
            set();
            A(
              s.box,
              { rotateX: [-90, 0] },
              { type: "spring", stiffness: 480, damping: 20 }
            );
          }
        );
      } else {
        set();
      }
    };

    const hop = (p: CrowdPerson) => {
      if (A) {
        A(
          p.hp,
          { y: [0, -26, 0], scale: [1, 1.06, 1] },
          { duration: 0.6, ease: [0.3, 0, 0.3, 1] }
        );
      }
    };

    const bump = (k: number) => {
      if (A) {
        A(btile, { scale: [1, k, 1] }, { duration: 0.45, ease: [0.3, 0, 0.2, 1] });
      }
    };

    const hit = (c: string) => {
      if (frozen) return;
      const e = $("." + c);
      if (!e) return;
      e.classList.remove("hit");
      void e.offsetWidth;
      e.classList.add("hit");
    };

    let side = 1;
    let di = 0;
    let nextAt = 0.6;

    function pick(): CrowdPerson | null {
      const act = S.filter((s) => s.p).map((s) => s.p!.px);
      const cx = W / 2;
      const minSpacing = W < 768 ? 220 : 400;
      const centerClear = W < 768 ? 60 : 120;
      const ok = (p: CrowdPerson) => {
        if (p.state !== "walk" || p.reached || p.t < 47) return false;
        const f = p.px + ((p.dir * p.speed) / 100) * W * 2.4;
        return (
          p.px > W * 0.13 &&
          p.px < W * 0.87 &&
          f > W * 0.1 &&
          f < W * 0.9 &&
          Math.abs(p.px - cx) > centerClear &&
          act.every((a) => Math.abs(a - p.px) > minSpacing)
        );
      };
      let c = P.filter(ok);
      const pref = c.filter((p) => (p.px - cx) * side > 0);
      if (pref.length) c = pref;
      if (!c.length) return null;
      side = -side;
      return c[(rnd() * c.length) | 0];
    }

    function start(now: number) {
      const s = S.find((slot) => !slot.p);
      if (!s) {
        nextAt = now + 0.2;
        return;
      }
      const p = pick();
      if (!p) {
        nextAt = now + 0.3;
        return;
      }
      const items = dataRef.current.length ? dataRef.current : DEFAULT_DATA;
      s.p = p;
      s.d = items[di++ % items.length];
      s.t0 = now;
      s.st = 0;
      s.ly = 0;
      nextAt = now + 2.4;
      p.state = "locked";
      p.el.style.zIndex = "200";
      p.img.style.filter = "none";
      p.img.style.transform = `scaleX(${p.dir}) scale(1.07)`;
    }

    const envelope = (x: number, y: number, rot: number, sc: number) => {
      g.save();
      g.translate(x, y);
      g.rotate(rot);
      g.scale(sc, sc);
      g.globalAlpha = 1;
      g.setLineDash([]);
      g.shadowColor = al(0.55);
      g.shadowBlur = 16;
      g.fillStyle = "#fff";
      g.strokeStyle = COL;
      g.lineWidth = 2;
      g.lineJoin = "round";
      g.beginPath();
      g.roundRect(-15, -10.5, 30, 21, 4);
      g.fill();
      g.shadowBlur = 0;
      g.stroke();
      g.beginPath();
      g.moveTo(-12.5, -7.5);
      g.lineTo(0, 2.5);
      g.lineTo(12.5, -7.5);
      g.stroke();
      g.restore();
    };

    const whatsappIcon = (x: number, y: number, lean: number, sc: number) => {
      g.save();
      g.translate(x, y);
      g.rotate(lean);
      g.scale(sc, sc);
      g.globalAlpha = 1;
      g.setLineDash([]);

      /* Official WhatsApp speech bubble (r=12.5 circle with bottom-left tail) */
      g.beginPath();
      g.arc(0, 0, 12.5, 2.688, 2.025, false);
      g.lineTo(-12.4, 12.4);
      g.closePath();

      /* Crisp white outer border with soft clinic-teal ambient shadow */
      g.shadowColor = al(0.45);
      g.shadowBlur = 14;
      g.strokeStyle = "#ffffff";
      g.lineWidth = 4;
      g.lineJoin = "round";
      g.stroke();

      /* Official WhatsApp green fill */
      g.shadowBlur = 0;
      g.fillStyle = "#25D366";
      g.fill();

      /* Crisp white telephone handset silhouette centered inside */
      g.fillStyle = "#ffffff";
      g.beginPath();
      g.moveTo(-6.2, -4.1);
      g.bezierCurveTo(-6.4, 0.8, -0.8, 6.4, 4.1, 6.2);
      g.quadraticCurveTo(5.9, 5.9, 6.1, 4.0);
      g.quadraticCurveTo(6.2, 3.3, 5.5, 2.9);
      g.lineTo(3.4, 1.8);
      g.quadraticCurveTo(2.7, 1.5, 2.2, 2.1);
      g.lineTo(1.5, 2.9);
      g.quadraticCurveTo(-1.45, 1.45, -2.9, -1.5);
      g.lineTo(-2.1, -2.2);
      g.quadraticCurveTo(-1.5, -2.7, -1.8, -3.4);
      g.lineTo(-2.9, -5.5);
      g.quadraticCurveTo(-3.3, -6.2, -4.0, -6.1);
      g.quadraticCurveTo(-5.9, -5.9, -6.2, -4.1);
      g.closePath();
      g.fill();

      g.restore();
    };

    function drawReach(
      s: ReachSlot,
      a: number,
      now: number,
      hx: number,
      hy: number
    ) {
      const p = s.p!;
      const P0: [number, number] = [BX, BY];
      const P1: [number, number] = [
        (P0[0] + hx) / 2,
        Math.min(BY, hy) - (26 + Math.abs(hx - P0[0]) * 0.07),
      ];
      const B = (u: number): [number, number] => {
        const v = 1 - u;
        return [
          v * v * P0[0] + 2 * v * u * P1[0] + u * u * hx,
          v * v * P0[1] + 2 * v * u * P1[1] + u * u * hy,
        ];
      };
      const seg = (u0: number, u1: number, n: number) => {
        g.beginPath();
        for (let i = 0; i <= n; i++) {
          const q = B(u0 + ((u1 - u0) * i) / n);
          if (i) g.lineTo(q[0], q[1]);
          else g.moveTo(q[0], q[1]);
        }
        g.stroke();
      };

      g.strokeStyle = COL;
      g.lineCap = "round";

      if (a < 3.75) {
        /* target ring locks onto the head */
        const R = p.w * 0.27;
        const k = Math.min(1, a / 0.5);
        const e = 1 - Math.pow(1 - k, 3);
        g.save();
        g.translate(hx, hy);
        g.rotate(now * 1.2);
        g.globalAlpha = 0.9 * k;
        g.lineWidth = 2;
        g.setLineDash([R * 0.5, R * 0.285]);
        g.beginPath();
        g.arc(0, 0, R * (2.2 - 1.2 * e), 0, 6.2832);
        g.stroke();
        g.restore();
      }

      if (a < 6.2) {
        /* the thread: dashed while aiming, solid while the reply comes back */
        g.save();
        g.lineWidth = 1.2;
        if (a < 3.75) {
          g.globalAlpha = 0.55;
          g.setLineDash([3, 6]);
          g.lineDashOffset = -now * 24;
          seg(0, Math.min(1, a / 0.6), 28);
        } else {
          g.globalAlpha = 0.35 * Math.min(1, (6.2 - a) / 0.4);
          seg(0, 1, 28);
        }
        g.restore();
      }

      if (a >= 2.9 && a < 3.75) {
        /* the email is thrown along the arc */
        const u = ease((a - 2.9) / 0.85);
        g.save();
        g.shadowColor = al(0.8);
        g.shadowBlur = 14;
        for (let i = 0; i < 14; i++) {
          const u1 = u - (0.46 * i) / 14;
          const u0 = u - (0.46 * (i + 1)) / 14;
          if (u1 <= 0) break;
          const f = 1 - i / 14;
          g.globalAlpha = f * 0.22;
          g.lineWidth = 16 * f;
          seg(Math.max(0, u0), u1, 3);
          g.globalAlpha = f * 0.95;
          g.lineWidth = 6 * f + 1;
          seg(Math.max(0, u0), u1, 3);
        }
        g.restore();
        const q = B(u);
        const q2 = B(Math.min(1, u + 0.02));
        const dx = q2[0] - q[0];
        envelope(
          q[0],
          q[1],
          Math.atan2(q2[1] - q[1], Math.abs(dx) || 1e-6) *
            (dx >= 0 ? 1 : -1) *
            0.6,
          Math.min(1, (a - 2.9) / 0.15)
        );
      }

      if (a >= 3.75 && a < 4.4) {
        /* it lands */
        const k = (a - 3.75) / 0.65;
        const e = 1 - Math.pow(1 - k, 3);
        g.save();
        g.globalAlpha = 1 - k;
        g.lineWidth = 2.5;
        g.beginPath();
        g.arc(hx, hy, p.w * 0.2 + e * p.w * 0.32, 0, 6.2832);
        g.stroke();
        g.lineWidth = 2;
        for (let i = 0; i < 10; i++) {
          const an = (i / 10) * 6.2832 + s.t0;
          const r0 = p.w * 0.3 + e * p.w * 0.22;
          const r1 = r0 + 12 * (1 - k);
          g.beginPath();
          g.moveTo(hx + Math.cos(an) * r0, hy + Math.sin(an) * r0);
          g.lineTo(hx + Math.cos(an) * r1, hy + Math.sin(an) * r1);
          g.stroke();
        }
        g.restore();
      }

      if (a >= 4.55 && a < 5.4) {
        /* the reply comes back along the arc */
        const u = 1 - ease((a - 4.55) / 0.85);
        g.save();
        g.shadowColor = al(0.65);
        g.shadowBlur = 12;
        for (let i = 0; i < 10; i++) {
          const u0 = u + (0.34 * i) / 10;
          const u1 = u + (0.34 * (i + 1)) / 10;
          if (u0 >= 1) break;
          const f = 1 - i / 10;
          g.globalAlpha = f * 0.18;
          g.lineWidth = 12 * f;
          seg(u0, Math.min(1, u1), 3);
          g.globalAlpha = f * 0.8;
          g.lineWidth = 4.5 * f + 0.8;
          seg(u0, Math.min(1, u1), 3);
        }
        g.restore();
        const q = B(u);
        const q2 = B(Math.max(0, u - 0.02));
        const dx = q2[0] - q[0];
        const dy = q2[1] - q[1];
        if (replyIconRef.current === "whatsapp") {
          const stepDist = Math.hypot(dx, dy) || 1;
          const subtleLean = (dx / stepDist) * 0.2;
          const scale = Math.min(1, (a - 4.55) / 0.12, (5.4 - a) / 0.14);
          whatsappIcon(q[0], q[1], subtleLean, scale);
        } else {
          envelope(
            q[0],
            q[1],
            Math.atan2(dy, Math.abs(dx) || 1e-6) * (dx >= 0 ? 1 : -1) * 0.55,
            Math.min(1, (5.4 - a) / 0.14)
          );
        }
      }
    }

    function positionPeople() {
      for (const p of P) {
        p.px = (p.x / 100) * W;
        p.pe.style.transform = `translate3d(${(p.px - p.w / 2).toFixed(1)}px,${(
          -p.h / 2 +
          p.bob
        ).toFixed(1)}px,0)`;
      }
    }

    if (frozen) {
      positionPeople();
      const first = P.find((p) => p.t >= 48 && p.px > W * 0.2 && p.px < W * 0.8) || P[0];
      const items = dataRef.current.length ? dataRef.current : DEFAULT_DATA;
      if (first && items[0]) {
        const s = S[0];
        s.p = first;
        s.d = items[0];
        first.el.style.zIndex = "200";
        first.img.style.filter = "none";
        first.img.style.transform = `scaleX(${first.dir}) scale(1.07)`;
        const [hx, hy] = head(first);
        setTipContent(s.box, s.d.tc, s.d.tag, s.d.signal, false);
        s.tip.style.transform = `translate3d(${hx.toFixed(1)}px,${(
          hy -
          first.h * 0.34
        ).toFixed(1)}px,0)`;
        pop(s.box, true);
        drawReach(s, 1.4, 1.4, hx, hy);
      }
      return () => {
        ro.disconnect();
        S.forEach((s) => s.tip.remove());
        crowd.innerHTML = "";
      };
    }

    let raf = 0;
    let tPrev = performance.now();
    let now = 0;

    const frame = (ts: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (ts - tPrev) / 1000));
      tPrev = ts;
      now += dt;

      /* Move walking crowd */
      for (const p of P) {
        const targetV = p.state === "locked" ? 0 : 1;
        p.v += (targetV - p.v) * Math.min(1, dt * 6);
        p.x += p.dir * p.speed * p.v * dt;
        p.ph += p.f * p.v * dt;
        p.bob = Math.abs(Math.sin(p.ph)) * -5 * p.v;

        if ((p.dir > 0 && p.x > 112) || (p.dir < 0 && p.x < -12)) {
          if (p.state === "walk") {
            place(p, false);
          }
        }

        p.px = (p.x / 100) * W;
        p.pe.style.transform = `translate3d(${(p.px - p.w / 2).toFixed(1)}px,${(
          -p.h / 2 +
          p.bob
        ).toFixed(1)}px,0)`;
      }

      /* Launch new reaches */
      if (now >= nextAt) {
        start(now);
      }

      /* Render active beams and stage transitions */
      g.clearRect(0, 0, W, H);

      for (const s of S) {
        if (!s.p || !s.d) continue;
        const p = s.p;
        const d = s.d;
        const a = now - s.t0;
        const [hx, hy] = head(p);

        const targetTipY = hy - p.h * 0.34;
        s.ly = s.ly ? s.ly + (targetTipY - s.ly) * Math.min(1, dt * 10) : targetTipY;
        const clampedX = Math.max(150, Math.min(W - 150, hx));
        s.tip.style.transform = `translate3d(${clampedX.toFixed(1)}px,${s.ly.toFixed(
          1
        )}px,0)`;

        /* Stage 0 -> 1: Buying/care signal pops over person */
        if (s.st === 0 && a >= 0.35) {
          s.st = 1;
          setTipContent(s.box, d.tc, d.tag, d.signal, false);
          pop(s.box, true);
          hit("p1");
        }

        /* Stage 1 -> 2: Compose pill opens and types personalized line */
        if (s.st === 1 && a >= 0.85) {
          s.st = 2;
          comp = s;
          clab.textContent = d.lab;
          ctxt.textContent = "";
          pop(cbox, true);
        }

        if (comp === s && a >= 0.9 && a < 2.8) {
          const progress = Math.min(1, (a - 0.9) / 1.7);
          const chars = Math.ceil(progress * d.line.length);
          ctxt.textContent = d.line.slice(0, chars);
        }

        /* Stage 2 -> 3: Launch message along arc */
        if (s.st === 2 && a >= 2.9) {
          s.st = 3;
          if (comp === s) {
            pop(cbox, false);
            comp = null;
          }
          bump(1.14);
          hit("p2");
        }

        /* Stage 3 -> 4: Lands on person -> hop, checkmark, flip to reply */
        if (s.st === 3 && a >= 3.75) {
          s.st = 4;
          hop(p);
          p.el.classList.add("done");
          flip(s);
        }

        /* Stage 4 -> 5: Reply arrives back at beacon */
        if (s.st === 4 && a >= 5.4) {
          s.st = 5;
          bump(1.18);
          hit("p3");
        }

        /* Stage 5 -> 6: Close tooltip and release person back into crowd */
        if (s.st === 5 && a >= 6.45) {
          s.st = 6;
          pop(s.box, false);
          p.state = "walk";
          p.reached = true;
          p.el.style.zIndex = String(p.t | 0);
          p.img.style.filter = fade(p);
          p.img.style.transform = `scaleX(${p.dir})`;
          s.p = null;
          s.d = null;
          continue;
        }

        drawReach(s, a, now, hx, hy);
      }

      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      S.forEach((s) => s.tip.remove());
      crowd.innerHTML = "";
    };
  }, []);

  const defaultHeadline = (
    <>
      <span className="w">Reach</span>{" "}
      <span className="w ph p1">the right people,</span>
      <br />
      <span className="w">with</span>{" "}
      <span className="w">
        <em className="ph p2">the right line</em>
      </span>{" "}
      <span className="w">and</span>{" "}
      <span className="w ph p3">real replies.</span>
    </>
  );

  return (
    <section
      ref={ref}
      style={style}
      className={`rch ${showNav ? "" : "rch-compact"} ${className}`.trim()}
    >
      <style>{CSS}</style>

      {/* Ambient gradient mesh, light dome, and subtle grain */}
      <div className="bg" aria-hidden="true">
        <i className="b1" />
        <i className="b2" />
        <i className="b3" />
        <i className="b4" />
        <div className="dome" />
        <svg className="grain" xmlns="http://www.w3.org/2000/svg">
          <filter id="rch-noise">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.82"
              numOctaves="3"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#rch-noise)" />
        </svg>
      </div>

      {/* Optional standalone navbar */}
      {showNav && (
        <header className="nav">
          <div className="in">
            <a className="brand" href="#top">
              <img src={LOGO} alt="" />
              <span>{brand}</span>
            </a>
            <nav className="links" aria-label="Hero navigation">
              <a href="#signals">Signals</a>
              <a href="#sequences">Sequences</a>
              <a href="#pricing">Pricing</a>
            </nav>
            <div className="acts">
              <a className="btn ghost" href="#login">
                Sign in
              </a>
              <a className="btn pri" href={primaryCta.href} onClick={primaryCta.onClick}>
                {primaryCta.label}
              </a>
            </div>
          </div>
        </header>
      )}

      {/* Hero headline & CTAs */}
      <div className="hero">
        <div className="kick">
          <i aria-hidden="true" />
          <span>{kicker}</span>
        </div>
        <h1>{headline ?? defaultHeadline}</h1>
        <p className="lead">{lead}</p>
        <div className="ctas">
          <a
            className="btn pri"
            href={primaryCta.href}
            onClick={primaryCta.onClick}
          >
            {primaryCta.label}
          </a>
          <a
            className="btn"
            href={secondaryCta.href}
            onClick={secondaryCta.onClick}
          >
            {secondaryCta.label}
          </a>
        </div>
      </div>

      {/* Center beacon tile */}
      <div className="beacon" aria-hidden="true">
        <div className="btile">
          {beaconContent ?? <img src={MARK} alt="" />}
        </div>
      </div>

      {/* Typing compose pill */}
      <div className="compose" aria-hidden="true">
        <div className="cen">
          <div className="cbox">
            <span className="lab" />
            <span className="txt" />
            <span className="caret" />
          </div>
        </div>
      </div>

      {/* Canvas for beams, rings, and flying envelopes */}
      <canvas className="fx" aria-hidden="true" />

      {/* Walking Open Peeps crowd */}
      <div className="crowd" aria-hidden="true" />
    </section>
  );
}

export default ColdEmailCrowdHero;
