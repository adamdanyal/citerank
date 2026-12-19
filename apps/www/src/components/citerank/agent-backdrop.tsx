import { useEffect, useRef } from "react";

/*
 * The animation behind the app's sign-up and sign-in pages, drawn behind a
 * closing panel here: prompt dots, and a small agent with a pulse ring that
 * wanders the space either side of the words and follows the pointer. It
 * sends sparks to the dots near it; a dot it wins lights up and draws a faint
 * line to its AI tool, three on each side, and now and then a tag floats up
 * from it.
 *
 * Nothing sits on the panel's words or its box: they are marked
 * data-keep-clear and measured from the real layout, again on every resize.
 * On a narrow screen nothing is drawn. With reduced motion it is one still
 * frame. It runs only while the tab is shown and the canvas is on screen.
 */

type Tone = "paper" | "rust";
type Rgb = [number, number, number];
type Rect = { x1: number; y1: number; x2: number; y2: number };
type Dot = { hx: number; hy: number; x: number; y: number; ph: number; won: number; hub: number };
type Hub = { name: string; left: boolean; x: number; y: number; pulse: number };
type Spark = { dot: Dot; sx: number; sy: number; t: number };
type Tag = { x: number; y: number; text: string; t: number };

type Palette = {
	ink: Rgb;
	dot: number;
	near: number;
	/** A dot the agent has won, its line and its tool's centre. */
	won: Rgb;
	hubText: Rgb;
	hubIdle: number;
	agent: Rgb;
	tag: Rgb;
	tagText: Rgb;
};

/** On the brand's colour: white dots, and what is won shines white. */
const ON_RUST: Palette = {
	ink: [255, 255, 255],
	dot: 0.3,
	near: 0.14,
	won: [255, 255, 255],
	hubText: [255, 255, 255],
	hubIdle: 0.45,
	agent: [255, 255, 255],
	tag: [255, 255, 255],
	tagText: [146, 58, 26],
};
/** On paper: ink dots, and what is won turns the brand's colour. */
const ON_PAPER: Palette = {
	ink: [26, 25, 23],
	dot: 0.16,
	near: 0.07,
	won: [184, 77, 37],
	hubText: [95, 89, 79],
	hubIdle: 0.3,
	agent: [120, 113, 108],
	tag: [184, 77, 37],
	tagText: [255, 255, 255],
};

/** The AI tools the dots are won for: even ones on the left, odd on the right, top to bottom. */
const HUBS = ["ChatGPT", "Gemini", "Google AI Overviews", "Google AI Mode", "Claude", "Bing AI Mode"];
const TAGS = ["+1 citation", "mentioned", "#1 answer", "cited", "+1 mention", "top 3", "New traffic", "New demand"];
const AGENT = "CiteRank.com";

/** Width from which it is drawn (Tailwind's lg). */
const MIN_WIDTH = 1024;
/** Dots at 1440×900; more or fewer with the panel's area. */
const DOTS_AT_1440x900 = 420;
/** How far the agent reaches for dots. */
const REACH = 170;
/** Dots, hubs and their labels stay this far from the words and the box. */
const DOT_PAD = 28;
/** The agent, with its ring and its name under it, stays this far. */
const AGENT_PAD = 48;
/** Nothing is drawn closer than this (a line passing by is cut here). */
const CLEAR_PAD = 10;
const TAU = Math.PI * 2;
/** Where a hub tries to stand, up or down from its own place, until its label is clear of the words. */
const HUB_SHIFTS = [0, -16, 16, -32, 32, -48, 48, -64, 64, -96, 96];

interface Scene {
	ctx: CanvasRenderingContext2D;
	canvas: HTMLCanvasElement;
	wrap: HTMLElement;
	palette: Palette;
	w: number;
	h: number;
	font: string;
	zones: Rect[];
	/** The hubs' names, which the agent walks round. */
	labels: Rect[];
	/** The column of words and the box, which the agent hops across. */
	col: { x1: number; x2: number };
	dots: Dot[];
	hubs: Hub[];
	sparks: Spark[];
	tags: Tag[];
	ax: number;
	ay: number;
	alpha: number;
	hopping: boolean;
	mx: number;
	my: number;
	pointer: boolean;
	side: number;
	sideTime: number;
	emit: number;
	laidOut: boolean;
}

const rgba = ([r, g, b]: Rgb, a: number) => `rgba(${r},${g},${b},${Math.max(0, Math.min(1, a)).toFixed(3)})`;
const mix = (a: Rgb, b: Rgb, k: number): Rgb => [
	Math.round(a[0] + (b[0] - a[0]) * k),
	Math.round(a[1] + (b[1] - a[1]) * k),
	Math.round(a[2] + (b[2] - a[2]) * k),
];
const grow = (r: Rect, pad: number): Rect => ({ x1: r.x1 - pad, y1: r.y1 - pad, x2: r.x2 + pad, y2: r.y2 + pad });
const inside = (r: Rect, x: number, y: number) => x > r.x1 && x < r.x2 && y > r.y1 && y < r.y2;
const overlaps = (a: Rect, b: Rect) => a.x1 < b.x2 && a.x2 > b.x1 && a.y1 < b.y2 && a.y2 > b.y1;
const blocked = (scene: Scene, x: number, y: number, pad: number) =>
	scene.zones.some((zone) => inside(grow(zone, pad), x, y));

/* The same numbers for the same seed, so the dots land in the same places on every load. */
function seededRandom(seed: number): () => number {
	let a = seed >>> 0;
	return () => {
		a = (a + 0x6d2b79f5) >>> 0;
		let t = a;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

/** The box of an element, in the wrapper. */
function boxOf(el: Element, origin: DOMRect): Rect[] {
	const r = el.getBoundingClientRect();
	if (!r.width || !r.height) return [];
	return [{ x1: r.left - origin.left, y1: r.top - origin.top, x2: r.right - origin.left, y2: r.bottom - origin.top }];
}

/** Measures the panel: its size, its font, and the boxes to keep clear. */
function measure(scene: Scene) {
	const { canvas, ctx, wrap } = scene;
	const origin = wrap.getBoundingClientRect();
	scene.w = origin.width;
	scene.h = origin.height;
	const dpr = Math.min(window.devicePixelRatio || 1, 2);
	canvas.width = Math.round(scene.w * dpr);
	canvas.height = Math.round(scene.h * dpr);
	ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
	scene.font = getComputedStyle(wrap).fontFamily || scene.font;
	scene.zones = [...wrap.querySelectorAll("[data-keep-clear]")].flatMap((el) => boxOf(el, origin));
	scene.col = scene.zones.length
		? {
				x1: Math.min(...scene.zones.map((zone) => zone.x1)) - AGENT_PAD,
				x2: Math.max(...scene.zones.map((zone) => zone.x2)) + AGENT_PAD,
			}
		: { x1: scene.w / 2, x2: scene.w / 2 };
}

function labelBox(left: boolean, x: number, y: number, textWidth: number): Rect {
	return left
		? { x1: x - 14, y1: y - 14, x2: x + 18 + textWidth, y2: y + 14 }
		: { x1: x - 18 - textWidth, y1: y - 14, x2: x + 14, y2: y + 14 };
}

function hasRoom(scene: Scene, box: Rect): boolean {
	const onPanel = box.x1 >= 8 && box.x2 <= scene.w - 8 && box.y1 >= 8 && box.y2 <= scene.h - 8;
	return onPanel && !scene.zones.some((zone) => overlaps(grow(zone, DOT_PAD), box));
}

/** The hubs in their places, moved up or down off the words; one that finds no room is left out. */
function placeHubs(scene: Scene): Rect[] {
	const { ctx, w, h } = scene;
	ctx.font = `600 14px ${scene.font}`;
	const boxes: Rect[] = [];
	scene.hubs = [];
	HUBS.forEach((name, index) => {
		const left = index % 2 === 0;
		const row = Math.floor(index / 2);
		const x = left ? w * (0.055 + 0.03 * row) : w * (0.945 - 0.03 * row);
		const textWidth = ctx.measureText(name).width;
		const shift = HUB_SHIFTS.find((dy) => hasRoom(scene, labelBox(left, x, h * (0.2 + 0.3 * row) + dy, textWidth)));
		if (shift === undefined) return;
		const y = h * (0.2 + 0.3 * row) + shift;
		boxes.push(labelBox(left, x, y, textWidth));
		scene.hubs.push({ name, left, x, y, pulse: 0 });
	});
	return boxes;
}

function nearestHub(hubs: Hub[], x: number, y: number): number {
	let best = Number.POSITIVE_INFINITY;
	let at = -1;
	hubs.forEach((hub, index) => {
		const distance = (hub.x - x) ** 2 + (hub.y - y) ** 2;
		if (distance < best) {
			best = distance;
			at = index;
		}
	});
	return at;
}

/** The same dots on every load for the same layout, off the words and the hubs' labels. */
function placeDots(scene: Scene, labels: Rect[]) {
	const rand = seededRandom(5);
	const count = Math.round((DOTS_AT_1440x900 * scene.w * scene.h) / (1440 * 900));
	scene.dots = [];
	for (let tries = 0; scene.dots.length < count && tries < count * 30; tries++) {
		const x = rand() * scene.w;
		const y = rand() * scene.h;
		const taken = blocked(scene, x, y, DOT_PAD) || labels.some((box) => inside(grow(box, 4), x, y));
		if (!taken) scene.dots.push({ hx: x, hy: y, x, y, ph: rand() * TAU, won: 0, hub: nearestHub(scene.hubs, x, y) });
	}
}

/** The nearest point to (x, y) the agent may stand on: outside every zone, on the panel. */
function clearOf(scene: Scene, x: number, y: number): [number, number] {
	let px = x;
	let py = y;
	for (let pass = 0; pass < 4; pass++) {
		const hit = [...scene.zones, ...scene.labels]
			.map((zone) => grow(zone, AGENT_PAD))
			.find((zone) => inside(zone, px, py));
		if (!hit) break;
		const ways: [number, number, number][] = [
			[px - hit.x1, hit.x1, py],
			[hit.x2 - px, hit.x2, py],
			[py - hit.y1, px, hit.y1],
			[hit.y2 - py, px, hit.y2],
		];
		const out = ways.filter(([, wx, wy]) => wx > 16 && wx < scene.w - 16 && wy > 16 && wy < scene.h - 16);
		if (!out.length) break;
		const nearest = out.reduce((a, b) => (b[0] < a[0] ? b : a));
		px = nearest[1];
		py = nearest[2];
	}
	// Far enough from the sides for its name to fit under it.
	return [Math.min(Math.max(px, 56), scene.w - 56), Math.min(Math.max(py, 16), scene.h - 40)];
}

function layout(scene: Scene) {
	measure(scene);
	scene.labels = placeHubs(scene);
	placeDots(scene, scene.labels);
	scene.sparks = [];
	scene.tags = [];
	const from: [number, number] = scene.laidOut ? [scene.ax, scene.ay] : [scene.col.x1 / 2, scene.h / 2];
	[scene.ax, scene.ay] = clearOf(scene, from[0], from[1]);
	scene.laidOut = true;
}

/** Whether the agent's straight way to (x, y) crosses the words. */
function crosses(scene: Scene, x: number, y: number): boolean {
	for (let i = 1; i <= 16; i++) {
		const k = i / 16;
		if (blocked(scene, scene.ax + (x - scene.ax) * k, scene.ay + (y - scene.ay) * k, AGENT_PAD - 2)) return true;
	}
	return false;
}

/** Where the agent is heading and how fast: to the pointer, or along its own slow round of one side. */
function heading(scene: Scene, t: number, dt: number): [number, number, number] {
	if (scene.pointer) return [...clearOf(scene, scene.mx, scene.my), 0.18];
	scene.sideTime += dt;
	if (scene.sideTime > 9000) {
		scene.sideTime = 0;
		scene.side = 1 - scene.side;
	}
	const leftSide = scene.side === 0;
	const centre = leftSide ? scene.col.x1 / 2 : (scene.col.x2 + scene.w) / 2;
	const span = (leftSide ? scene.col.x1 : scene.w - scene.col.x2) * 0.32;
	const x = centre + span * Math.sin(t / 2600);
	const y = scene.h * (0.5 + 0.34 * Math.sin(t / 1700 + 1));
	return [...clearOf(scene, x, y), 0.03];
}

function moveAgent(scene: Scene, t: number, dt: number) {
	const [tx, ty, ease] = heading(scene, t, dt);
	// Across the words it fades out, and in again on the other side.
	if (!scene.hopping && crosses(scene, tx, ty)) scene.hopping = true;
	if (scene.hopping) {
		scene.alpha = Math.max(0, scene.alpha - dt / 220);
		if (scene.alpha === 0) {
			scene.ax = tx;
			scene.ay = ty;
			scene.hopping = false;
		}
		return;
	}
	scene.alpha = Math.min(1, scene.alpha + dt / 220);
	scene.ax += (tx - scene.ax) * ease;
	scene.ay += (ty - scene.ay) * ease;
}

/** A tag over a won dot, if its whole way up stays clear of the words. */
function addTag(scene: Scene, dot: Dot) {
	const text = TAGS[Math.floor(Math.random() * TAGS.length)] ?? "";
	scene.ctx.font = `600 13px ${scene.font}`;
	const width = scene.ctx.measureText(text).width + 20;
	const way = { x1: dot.x - width / 2, y1: dot.y - 46, x2: dot.x + width / 2, y2: dot.y + 4 };
	const onPanel = way.x1 >= 4 && way.x2 <= scene.w - 4 && way.y1 >= 4;
	if (onPanel && !scene.zones.some((zone) => overlaps(grow(zone, CLEAR_PAD + 6), way))) {
		scene.tags.push({ x: dot.x, y: dot.y, text, t: 0 });
	}
}

function sendSparks(scene: Scene, dt: number) {
	scene.emit += dt;
	const every = scene.pointer ? 70 : 160;
	while (scene.emit > every) {
		scene.emit -= every;
		if (scene.alpha < 0.6) continue;
		const near = scene.dots.filter(
			(dot) => dot.won < 0.3 && (dot.x - scene.ax) ** 2 + (dot.y - scene.ay) ** 2 < REACH ** 2,
		);
		const dot = near[Math.floor(Math.random() * near.length)];
		if (dot) scene.sparks.push({ dot, sx: scene.ax, sy: scene.ay, t: 0 });
	}
}

/** A spark that arrives wins its dot, wakes the dot's hub, and now and then raises a tag. */
function landSparks(scene: Scene, dt: number) {
	const flying: Spark[] = [];
	for (const spark of scene.sparks) {
		spark.t += dt / 520;
		if (spark.t < 1) {
			flying.push(spark);
			continue;
		}
		spark.dot.won = 1;
		const hub = scene.hubs[spark.dot.hub];
		if (hub) hub.pulse = 1;
		if (Math.random() < (scene.pointer ? 0.12 : 0.07) && scene.tags.length < 5) addTag(scene, spark.dot);
	}
	scene.sparks = flying;
}

function step(scene: Scene, t: number, dt: number) {
	moveAgent(scene, t, dt);
	for (const dot of scene.dots) {
		dot.x = dot.hx + Math.sin(t / 2000 + dot.ph) * 3;
		dot.y = dot.hy + Math.cos(t / 2400 + dot.ph) * 3;
		dot.won = Math.max(0, dot.won - dt / 6000);
	}
	sendSparks(scene, dt);
	landSparks(scene, dt);
	for (const tag of scene.tags) tag.t += dt / 1600;
	scene.tags = scene.tags.filter((tag) => tag.t < 1);
	for (const hub of scene.hubs) hub.pulse = Math.max(0, hub.pulse - dt / 900);
}

function line(ctx: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number) {
	ctx.beginPath();
	ctx.moveTo(x1, y1);
	ctx.lineTo(x2, y2);
	ctx.stroke();
}

function disc(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number) {
	ctx.beginPath();
	ctx.arc(x, y, radius, 0, TAU);
	ctx.fill();
}

function drawDots(scene: Scene) {
	const { ctx, palette: c } = scene;
	ctx.lineWidth = 1;
	for (const dot of scene.dots) {
		const hub = scene.hubs[dot.hub];
		if (dot.won > 0.05 && hub) {
			ctx.strokeStyle = rgba(c.won, 0.22 * dot.won);
			line(ctx, dot.x, dot.y, hub.x, hub.y);
		}
		const reach = Math.hypot(dot.x - scene.ax, dot.y - scene.ay);
		if (reach < REACH) {
			ctx.strokeStyle = rgba(c.ink, c.near * (1 - reach / REACH) * scene.alpha);
			line(ctx, scene.ax, scene.ay, dot.x, dot.y);
		}
	}
	for (const dot of scene.dots) {
		ctx.fillStyle = dot.won > 0.02 ? rgba(mix(c.ink, c.won, dot.won), 0.25 + 0.6 * dot.won) : rgba(c.ink, c.dot);
		disc(ctx, dot.x, dot.y, 1.6 + 1.2 * dot.won);
	}
	ctx.fillStyle = rgba(c.won, 0.95);
	for (const spark of scene.sparks) {
		const eased = 1 - (1 - spark.t) ** 3;
		const x = spark.sx + (spark.dot.x - spark.sx) * eased;
		const y = spark.sy + (spark.dot.y - spark.sy) * eased - Math.sin(spark.t * Math.PI) * 14;
		disc(ctx, x, y, 2);
	}
}

function drawHubs(scene: Scene) {
	const { ctx, palette: c } = scene;
	ctx.font = `600 14px ${scene.font}`;
	ctx.textBaseline = "middle";
	for (const hub of scene.hubs) {
		ctx.strokeStyle = rgba(c.ink, 0.18 + 0.4 * hub.pulse);
		ctx.beginPath();
		ctx.arc(hub.x, hub.y, 8 + 4 * hub.pulse, 0, TAU);
		ctx.stroke();
		ctx.fillStyle = hub.pulse > 0.05 ? rgba(c.won, 0.5 + 0.5 * hub.pulse) : rgba(c.ink, c.hubIdle);
		disc(ctx, hub.x, hub.y, 3.5);
		ctx.fillStyle = rgba(c.hubText, 0.62 + 0.38 * hub.pulse);
		ctx.textAlign = hub.left ? "left" : "right";
		ctx.fillText(hub.name, hub.x + (hub.left ? 18 : -18), hub.y);
	}
}

function drawAgent(scene: Scene) {
	const { ctx, palette: c } = scene;
	ctx.globalAlpha = scene.alpha;
	const pulse = (Date.now() % 1400) / 1400;
	ctx.strokeStyle = rgba(c.agent, 0.5 * (1 - pulse));
	ctx.lineWidth = 1.5;
	ctx.beginPath();
	ctx.arc(scene.ax, scene.ay, 8 + 18 * pulse, 0, TAU);
	ctx.stroke();
	ctx.fillStyle = rgba(c.agent, 1);
	disc(ctx, scene.ax, scene.ay, 4);
	ctx.font = `600 13px ${scene.font}`;
	ctx.textAlign = "center";
	ctx.textBaseline = "top";
	ctx.fillStyle = rgba(c.hubText, 0.9);
	ctx.fillText(AGENT, scene.ax, scene.ay + 14);
	ctx.globalAlpha = 1;
}

function drawTags(scene: Scene) {
	const { ctx, palette: c } = scene;
	ctx.font = `600 13px ${scene.font}`;
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	for (const tag of scene.tags) {
		const shown = tag.t < 0.2 ? tag.t / 0.2 : 1 - (tag.t - 0.2) / 0.8;
		const y = tag.y - 10 - tag.t * 22;
		const width = ctx.measureText(tag.text).width + 20;
		ctx.fillStyle = rgba(c.tag, 0.92 * shown);
		ctx.beginPath();
		ctx.roundRect(tag.x - width / 2, y - 12, width, 24, 12);
		ctx.fill();
		ctx.fillStyle = rgba(c.tagText, shown);
		ctx.fillText(tag.text, tag.x, y + 0.5);
	}
}

function draw(scene: Scene) {
	const { ctx } = scene;
	ctx.clearRect(0, 0, scene.w, scene.h);
	drawDots(scene);
	drawHubs(scene);
	drawAgent(scene);
	drawTags(scene);
	// Whatever crossed the words or the box is wiped there.
	for (const zone of scene.zones) {
		const r = grow(zone, CLEAR_PAD);
		ctx.clearRect(r.x1, r.y1, r.x2 - r.x1, r.y2 - r.y1);
	}
}

/** One still frame: a fifth of the dots won. */
function drawStill(scene: Scene) {
	scene.dots.forEach((dot, index) => {
		dot.won = index % 5 === 0 ? 0.8 : 0;
	});
	scene.sparks = [];
	scene.tags = [];
	scene.alpha = 1;
	draw(scene);
}

function newScene(canvas: HTMLCanvasElement, wrap: HTMLElement, ctx: CanvasRenderingContext2D, tone: Tone): Scene {
	return {
		ctx,
		canvas,
		wrap,
		palette: tone === "rust" ? ON_RUST : ON_PAPER,
		w: 0,
		h: 0,
		font: "Inter, Arial, sans-serif",
		zones: [],
		labels: [],
		col: { x1: 0, x2: 0 },
		dots: [],
		hubs: [],
		sparks: [],
		tags: [],
		ax: 0,
		ay: 0,
		alpha: 1,
		hopping: false,
		mx: 0,
		my: 0,
		pointer: false,
		side: 0,
		sideTime: 0,
		emit: 0,
		laidOut: false,
	};
}

/** Starts the animation on `canvas`, filling `wrap`, with `wrap`'s [data-keep-clear] elements kept clear. Returns the stop. */
function runAgent(canvas: HTMLCanvasElement, wrap: HTMLElement, tone: Tone): () => void {
	const ctx = canvas.getContext("2d");
	if (!ctx) return () => {};
	const scene = newScene(canvas, wrap, ctx, tone);
	const wide = window.matchMedia(`(min-width: ${MIN_WIDTH}px)`);
	const still = window.matchMedia("(prefers-reduced-motion: reduce)");
	let raf = 0;
	let last = 0;
	let relayout = 0;
	let onScreen = true;
	let ended = false;

	const frame = (t: number) => {
		if (ended) return;
		const dt = last ? Math.min(t - last, 50) : 16;
		last = t;
		step(scene, t, dt);
		draw(scene);
		raf = requestAnimationFrame(frame);
	};
	const stop = () => {
		cancelAnimationFrame(raf);
		raf = 0;
		last = 0;
	};
	/** Runs, draws one still frame, or rests, as the page is now. */
	const sync = () => {
		if (ended || !wide.matches) return stop();
		if (!scene.laidOut) layout(scene);
		if (still.matches) {
			stop();
			return drawStill(scene);
		}
		if (!onScreen || document.hidden) return stop();
		if (!raf) raf = requestAnimationFrame(frame);
	};
	const onResize = () => {
		if (ended || relayout) return;
		relayout = requestAnimationFrame(() => {
			relayout = 0;
			if (wide.matches) layout(scene);
			sync();
		});
	};
	const onMove = (event: PointerEvent) => {
		const r = wrap.getBoundingClientRect();
		scene.mx = event.clientX - r.left;
		scene.my = event.clientY - r.top;
		scene.pointer = true;
	};
	const onLeave = () => {
		scene.pointer = false;
	};

	wrap.addEventListener("pointermove", onMove);
	wrap.addEventListener("pointerleave", onLeave);
	document.addEventListener("visibilitychange", sync);
	wide.addEventListener("change", onResize);
	still.addEventListener("change", sync);
	const resizing = new ResizeObserver(onResize);
	resizing.observe(wrap);
	const seeing = new IntersectionObserver(([entry]) => {
		onScreen = entry?.isIntersecting ?? true;
		sync();
	});
	seeing.observe(canvas);
	// Hub labels are measured in the page's font, once it has loaded.
	void document.fonts?.ready.then(onResize, () => {});
	sync();

	return () => {
		ended = true;
		stop();
		cancelAnimationFrame(relayout);
		wrap.removeEventListener("pointermove", onMove);
		wrap.removeEventListener("pointerleave", onLeave);
		document.removeEventListener("visibilitychange", sync);
		wide.removeEventListener("change", onResize);
		still.removeEventListener("change", sync);
		resizing.disconnect();
		seeing.disconnect();
	};
}

/** `tone` is the panel it stands on: the brand's colour, or paper. The panel must be `relative`. */
export function AgentBackdrop({ tone = "paper" }: { tone?: Tone }) {
	const ref = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = ref.current;
		const wrap = canvas?.parentElement;
		if (!canvas || !wrap) return;
		return runAgent(canvas, wrap, tone);
	}, [tone]);

	return <canvas ref={ref} className="pointer-events-none absolute inset-0 hidden size-full lg:block" />;
}
