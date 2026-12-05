import { AppLogo, appIconId } from "@/components/citerank/v2/app-logo";
import { BOX, BOX_META, BOX_PAD, CAPS, Sample, UP } from "./figures";
import { WideShot } from "./hero";
import { Live } from "./parts";

/*
 * The column of product cards beside the shopping page's head drifts up and
 * back over 24 seconds, without end, while it is on screen.
 */
const SHOP_CSS = `
@keyframes sh-drift{0%,100%{transform:none}50%{transform:translateY(-52px)}}
@media (prefers-reduced-motion: no-preference){
[data-fx="loop"] .sh-drift{animation:sh-drift 24s linear infinite}
}
`;

interface Product {
	name: string;
	kind: string;
	price: string;
	share: string;
	change: string;
	tone: string;
}

const STREAM: Product[][] = [
	[
		{ name: "Linen throw", kind: "Living", price: "$69", share: "74%", change: "+11.1%", tone: "bg-[#e9dccb]" },
		{ name: "Stoneware mug set", kind: "Kitchen", price: "$42", share: "82%", change: "+13.5%", tone: "bg-[#d7dccf]" },
		{ name: "Glass carafe", kind: "Kitchen", price: "$29", share: "68%", change: "+7.4%", tone: "bg-[#dfe3e6]" },
	],
	[
		{ name: "Oak serving board", kind: "Kitchen", price: "$58", share: "83%", change: "+11.2%", tone: "bg-[#e6d3c1]" },
		{ name: "Wool blanket", kind: "Bedroom", price: "$120", share: "77%", change: "+8.3%", tone: "bg-[#efdcd3]" },
		{ name: "Cotton apron", kind: "Kitchen", price: "$34", share: "85%", change: "+10.4%", tone: "bg-[#e3e0d6]" },
	],
];

function ProductCard({ product }: { product: Product }) {
	return (
		<li className="overflow-hidden rounded-[14px] bg-white shadow-lift ring-1 ring-zinc-200">
			<div className={`relative grid h-[150px] place-items-center sm:h-[170px] ${product.tone}`}>
				<span className="absolute top-2.5 left-2.5 rounded-full bg-white/85 px-2 py-0.5 text-[0.6875rem] leading-4 font-medium text-ink">
					{product.price}
				</span>
				<span className="block h-[70%] w-[38%] rounded-[18px] bg-white/45 ring-1 ring-white/60" />
			</div>
			<div className="p-3 sm:p-3.5">
				<p className="text-[0.6875rem] leading-4 text-zinc-600">{product.kind}</p>
				<p className="mt-0.5 truncate text-[0.8125rem] leading-5 font-semibold text-ink">{product.name}</p>
				<p className="mt-1.5 text-[0.8125rem] leading-5 font-semibold text-ink tabular-nums">
					{product.share} <span className={`ml-1 text-[0.75rem] font-medium ${UP}`}>{product.change}</span>
				</p>
			</div>
		</li>
	);
}

/* Product cards in two columns, the second set lower, with the paper fading over their top and foot. */
function ShopStream() {
	return (
		<Sample says="A sample of six products on AI shopping shelves, each with its price, shelf share and change.">
			<style>{SHOP_CSS}</style>
			<Live className="relative h-[450px] overflow-hidden rounded-[18px] ring-1 ring-zinc-200 sm:h-[540px] lg:h-[610px] lg:rounded-none lg:ring-0 lg:[border-inline:1px_solid_var(--color-zinc-200)]">
				<span className="pointer-events-none absolute inset-x-0 top-0 z-[3] h-[100px] bg-linear-to-b from-paper to-paper/0" />
				<span className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-[100px] bg-linear-to-t from-paper to-paper/0" />
				<div className="sh-drift absolute inset-x-1.5 -top-[60px] grid grid-cols-2 gap-[9px] sm:inset-x-[22px] sm:-top-[85px] sm:gap-3.5">
					{STREAM.map((column, index) => (
						<ul
							key={column[0]?.name}
							className={`grid gap-[9px] sm:gap-3.5 ${index === 1 ? "translate-y-[55px] sm:translate-y-[84px]" : ""}`}
						>
							{column.map((product) => (
								<ProductCard key={product.name} product={product} />
							))}
						</ul>
					))}
				</div>
			</Live>
		</Sample>
	);
}

function ShopScreen() {
	return <WideShot screen="shopping" />;
}

function Tabs({ on }: { on: string }) {
	return (
		<p className="flex flex-wrap gap-1 rounded-lg bg-paper-2 p-1 text-[0.75rem] leading-5">
			{["Shelf", "Products", "Competitors"].map((tab) => (
				<span
					key={tab}
					className={`rounded-md px-2.5 py-1 ${tab === on ? "bg-white font-medium text-ink ring-1 ring-zinc-200" : "text-zinc-600"}`}
				>
					{tab}
				</span>
			))}
		</p>
	);
}

const QUESTIONS = [
	{ ask: "Best linen throw for a sofa", topic: "Living room", cards: 232 },
	{ ask: "Which mugs keep coffee hot longest?", topic: "Kitchen", cards: 127 },
	{ ask: "Gift ideas for someone who loves cooking", topic: "Gifts", cards: 96 },
	{ ask: "Wool or cotton blanket for winter", topic: "Bedroom", cards: 48 },
	{ ask: "Durable serving boards that last", topic: "Kitchen", cards: 30 },
];

function ShopQuestions() {
	return (
		<Sample says="A sample of five shopping questions, each with its topic and how many product cards its answers showed.">
			<div className={`${BOX} ${BOX_PAD}`}>
				<Tabs on="Shelf" />
				<ul className="mt-3 grid gap-2">
					{QUESTIONS.map((row) => (
						<li
							key={row.ask}
							className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-lg px-3 py-2.5 ring-1 ring-zinc-200 sm:grid-cols-[minmax(0,1fr)_auto_2.5rem]"
						>
							<span className="truncate text-[0.8125rem] leading-5 text-ink">{row.ask}</span>
							<span className="hidden rounded-full bg-paper-2 px-2 py-0.5 text-[0.6875rem] leading-4 text-zinc-700 sm:block">
								{row.topic}
							</span>
							<span className="text-right text-[0.8125rem] leading-5 font-semibold text-ink tabular-nums">
								{row.cards}
							</span>
						</li>
					))}
				</ul>
			</div>
		</Sample>
	);
}

const RIVALS = [
	{ name: "Hearthline", site: "hearthline.com", products: 84, share: 31 },
	{ name: "Oakandloom", site: "oakandloom.com", products: 67, share: 24 },
	{ name: "Pantrywell", site: "pantrywell.com", products: 38, share: 14 },
	{ name: "Northnest", site: "northnest.com", products: 22, share: 8 },
];

function ShopRivals() {
	return (
		<Sample says="A sample of four rival shops by products on the shelf and share of the shelf, led by Hearthline at 31%.">
			<div className={`${BOX} ${BOX_PAD}`}>
				<Tabs on="Competitors" />
				<ul className="mt-3 grid grid-cols-2 gap-2">
					{RIVALS.map((rival, index) => (
						<li key={rival.name} className="min-w-0 rounded-lg p-3 ring-1 ring-zinc-200">
							<p className="flex items-baseline justify-between gap-2">
								<span className="truncate text-[0.8125rem] leading-5 font-semibold text-ink">{rival.name}</span>
								<span className="hidden truncate text-[0.6875rem] leading-4 text-zinc-600 sm:block">{rival.site}</span>
							</p>
							<div className="mt-2 grid grid-cols-2 gap-2">
								<span className="min-w-0">
									<span className={`${CAPS} block truncate`}>Products</span>
									<strong className="font-heading text-[1.125rem] leading-6 text-ink tabular-nums">
										{rival.products}
									</strong>
								</span>
								<span className="min-w-0 text-right">
									<span className={`${CAPS} block truncate`}>Shelf share</span>
									<strong className="font-heading text-[1.125rem] leading-6 text-ink tabular-nums">
										{rival.share}%
									</strong>
								</span>
							</div>
							<span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-paper-2">
								<span
									style={{ width: `${rival.share * 2.5}%` }}
									className={`block h-full rounded-full ${index === 0 ? "bg-rust" : "bg-ink"}`}
								/>
							</span>
						</li>
					))}
				</ul>
			</div>
		</Sample>
	);
}

const MINE = [
	{ name: "Linen throw", share: "74%", change: "+11%", tone: "bg-[#e9dccb]" },
	{ name: "Stoneware mug set", share: "81%", change: "+6%", tone: "bg-[#d7dccf]" },
	{ name: "Wool blanket", share: "69%", change: "+3%", tone: "bg-[#efdcd3]" },
];

function ShopProducts() {
	return (
		<Sample says="A sample of three of your products with how often each appears on the shelf and its change.">
			<div className={`${BOX} ${BOX_PAD}`}>
				<Tabs on="Products" />
				<ul className="mt-3 grid grid-cols-3 gap-2">
					{MINE.map((product) => (
						<li key={product.name} className="min-w-0 overflow-hidden rounded-lg ring-1 ring-zinc-200">
							<span className={`grid h-24 place-items-center ${product.tone}`}>
								<span className="block h-[64%] w-[36%] rounded-xl bg-white/45 ring-1 ring-white/60" />
							</span>
							<span className="block p-2.5">
								<span className="block truncate text-[0.75rem] leading-4 font-semibold text-ink">{product.name}</span>
								<span className="mt-1 flex items-baseline justify-between gap-1 text-[0.75rem] leading-4 tabular-nums">
									<span className="text-ink">{product.share}</span>
									<span className={UP}>{product.change}</span>
								</span>
							</span>
						</li>
					))}
				</ul>
			</div>
		</Sample>
	);
}

const SENT = [
	{ product: "Linen throw", tool: "chatgpt", shop: "Your shop", times: 18 },
	{ product: "Wool blanket", tool: "google-ai-mode", shop: "Hearthline", times: 12 },
	{ product: "Stoneware mug set", tool: "chatgpt", shop: "A marketplace", times: 9 },
	{ product: "Oak serving board", tool: "gemini", shop: "Your shop", times: 7 },
	{ product: "Cotton apron", tool: "google-ai-mode", shop: "A reseller", times: 5 },
];

function ShopMerchants() {
	return (
		<Sample says="A sample of five products with the AI tool that showed them and the shop it sent buyers to.">
			<div className={`${BOX} ${BOX_PAD}`}>
				<p className={`${CAPS} grid grid-cols-[minmax(0,1fr)_2.5rem_minmax(0,6rem)_2.5rem] gap-3 pb-2`}>
					<span>Product</span>
					<span>Tool</span>
					<span>Shop</span>
					<span className="text-right">Times</span>
				</p>
				<ul>
					{SENT.map((row) => (
						<li
							key={row.product}
							className="grid grid-cols-[minmax(0,1fr)_2.5rem_minmax(0,6rem)_2.5rem] items-center gap-3 border-t border-zinc-200 py-2.5 text-[0.8125rem] leading-5"
						>
							<span className="truncate font-medium text-ink">{row.product}</span>
							<AppLogo id={appIconId(row.tool)} className="size-4" />
							<span className={`${BOX_META} truncate`}>{row.shop}</span>
							<span className="text-right text-ink tabular-nums">{row.times}</span>
						</li>
					))}
				</ul>
			</div>
		</Sample>
	);
}

export const SHOPPING_FIGURES = {
	"shop-stream": ShopStream,
	"shop-screen": ShopScreen,
	"shop-questions": ShopQuestions,
	"shop-rivals": ShopRivals,
	"shop-products": ShopProducts,
	"shop-merchants": ShopMerchants,
};
