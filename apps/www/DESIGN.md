# Design: CiteRank.com marketing site

The locked system. Every Hallmark run reads this first and pages share it. Change it on purpose; the file is the rule.

## System

- Genre: modern-minimal
- Shape of the first page: Stat-Led
- Theme: brand (rust and ink on white; Schibsted Grotesk over Inter)
- Axes: light/grotesk-sans/warm · posture: Restrained

## Tokens

`src/styles.css` holds them in its `@theme` block, on the project's own names. The roles:

```css
--color-paper: #ffffff;  --color-paper-2: #f4f3f0;  --color-paper-3: #ebe8e1;
--color-ink: #1a1917;  /* secondary text */ --color-zinc-700: #47423a;  /* muted */ --color-zinc-600: #5f594f;
/* rule */ --color-zinc-200: #e7e3dc;
/* on the ink bands */ --color-ink-well: #262420;  --color-ink-rule: #3a3731;
/* accent */ --color-rust: #b84d25;  /* its text */ --color-paper;  /* focus */ --color-rust;
--font-display: "Schibsted Grotesk";  --font-body: "Inter";  /* outlier, code and measured figures only */ "JetBrains Mono";
--radius-card: 12px;  /* pill */ 999px;  /* rule */ 1px;  --shadow-card: one 1px shadow, menus only;  --shadow-lift: cards on a white section;
--text-display: 48px;  --text-display-s: 48px;  --text-section: 44px;  --text-title: 20px;  --text-lead: 18px;  /* from a tablet up; 36, 36, 32, 20 and 17px on a phone */
```

Body is 16px and labels 14px. The container is 1440px with 64px gutters (24px under 60rem, 16px under 40rem). Sections part by 120, 144 or 176px; a band takes 120px either side.

## Controls

- Primary: rust fill, paper text · pill · 52px (44px in the nav)
- Secondary: 1px outline · same radius and height

## Motion

- Character: still. No reveals; colour changes take 200ms; the pinned screens move only with the scroll.

## Page rules

- The owner's rule comes first: a ten-year-old can follow every section. One picture or one list, large type, and nothing to operate before the point is clear.
- Under the hero a section is white, and what it shows sits on white cards lifted by `--shadow-lift`: a picture, a list of the apps, a plan. Two panels on the page are ink: the agency's, and the call to action that ends it. No card inside a card.
- Tried and taken out on the owner's word, so not to be tried again without asking: every section on ink, a grid of coloured tiles holding product panels, and flat pale sections of ruled text.
- A thing you get is marked with the rust tick (`Tick` in the kit). The plan to pick stands under a rust band.
- A list sits on one lifted card, its rows parted by hairlines (`LIST_CARD`). Steps in order open on the numbered rust disc, as rows on one card or a card each (`StepRows`, `StepCards`), never a bare numeral. Places to go next are lifted cards that are each one link (`LinkCards`). An index of many short links runs down columns on one card (`INDEX_CARD`).
- A row that leads to one page is one link: the whole row takes the click, and a second link in it sits above (`ToolGrid`).
- A long list opens on its first twenty rows with one button to show the rest. Every row stays in the page's HTML and shows with scripting off.
- A field has a visible label above it, an edge at 3:1 and the height of the buttons. The directory's search box narrows the list as a name is typed and clears with one button.
- A call is booked in one place only: the "Book a call" button in the agency page's price box. It opens a full-screen popup of three questions, one per screen with lettered choices, then the Cal.com calendar in the brand's rust. A No to the price is shown the tracker plans and no calendar. Every other "Book a call" leads to the agency page; its hero's button scrolls to the price box.
- A comparison table stays a flat ruled table on the page: its head pins under the nav and its first column pins on a phone, and a card would clip both.
- Three weights: 400 for body, 500 for labels and controls, 600 for display. Only the logo's wordmark is 700.
- Every page sets its type as the home page does: a page's title and a section's title in the display face at 600 with tight spacing (-0.035em and -0.03em), the line under a title at 18px on a 1.75 line, and buttons 44px tall with 15px words. A new page takes these from the kit and sets no size of its own.
- Labels are the body face in sentence case. Mono is for code and measured figures.
- The header holds the logo, three menus (Platform, Solutions, Resources), Pricing, Sign in and one button. A menu is one panel as wide as the bar's content: its pages on the left, each with one line under its name, and one or two of them as pictures of the app on the right. Platform also shows each AI tool's logo, linked to that tool's tracker page. The footer holds the brand block, five flat columns (Product, AI visibility trackers, Compare, Learn, Company) and the legal row. Between them the two link, from every page, what a buyer or an AI tool most needs: the features, every tracker page, the six comparisons buyers look for most, the AEO and GEO guides, and how the data is collected. Every other page is reached from its hub, so neither grows a list of every page.
- No label stands over a page's or a section's heading: no pill, dot label, kicker or line of capitals. The heading says what the part is. A card may keep a tag that carries a fact of its own (a post's category, a step's number, a plan's badge).
- A plan's box on the pricing page holds, in order: the plan's name, one line on who it is for, the price with the yearly switch beside it, one line under the price, the AI tools it tracks, the AI tools it can add as buttons that change the price, one button, then what the plan holds in ruled rows. The three boxes share their rows, have no outline, and the plan to pick is the tinted one. Each AI tool is a small tile that names itself when pointed at; a tile in the plan carries a tick. A price is set in the display face, not mono.
- The sign-up action reads "Start tracking" wherever it appears.
- The sign-up action is in the header at every width from 350px. Nothing follows the visitor down the page: no bar fixed to the bottom of a phone.
- A link in text has a dotted underline, and on hover only its colour changes, to rust (`LINK` in the kit; on ink, `LINK_ON_INK`). A row or card that is one link changes its title's colour the same way and takes no underline.
- An inner page's head sits close to the first section it introduces: 48px on a phone, 64px on a tablet, 88px on a laptop, measured from the last line of the head. Between two sections the gap stays 144px or more.
- A section head of three or four words stays on one line on a phone: `--text-section` gives way to the screen's width under 480px.
- A sentence under a head takes one line where the screen allows, and never more than two. A ticked line takes one line on any phone; where it would not fit, the type gives way first.
- A ticked list is the body face at `--text-lead`, not the display face.
- Under a row of buttons that fills the width, the small line is centred. Beside a column of text it aligns with the buttons.
- An FAQ answer is three short sentences of 205 to 232 characters, about forty words: the answer first, then two facts behind it. Every answer on a page is the same size (three lines from a tablet up), and they all stand open.
- On the about page a person is credited under their portrait: name, role, then the LinkedIn mark with the follower count. Beside a quote the credit is one row: a round picture, then the name and LinkedIn on a line with the role and company under them.
- A page closes on a quote from each founder, on two cards of one size, then one ink panel with a head, a line and the two actions (`Closing`). The two quotes are the same length, name the company and state something a reader can check, and are set in the body face at normal weight. Blog posts and every index end the same way. The about page already tells the founders' story and shows the panel alone; the agency page shows the two founder cards under its head instead, as "Who does the work", and ends on its booking band; support, the policies and the docs end without one.
- Where the AI apps are listed, each logo is drawn in its own colours (`--color-logo-*`). Those colours appear nowhere else.
- An AI tool the site names but cannot track yet is listed with the others and carries the small "Soon" tag beside its name (`SoonTag` in the kit): on a tile, in the menu, in the footer and on the price list. Its own page says first that tracking is not available today, shows no screen and no price, and offers "Tell me when it is ready", an email to the team, where the other pages offer the trial.
- The chat bubble is the brand's rust. Crisp's palette has no such colour, so `styles.css` sets the rust ramp on the variables its chatbox paints from (`--chat-rust*`).
- The free report starts in one box (`QuickReportForm`) on the free report page, which takes a website and nothing else. The field and its button sit inside one white row with a rust edge, on a tinted frame that carries one small line under the row. The field's name is inside it, so nothing stands above the box, and three ticks stand under it. The home page's hero keeps its two buttons.
- The box opens the report's steps (`/report/new`), a page with no site menu or footer: one question a screen on the left under a thin line of progress, the offer on a rust panel on the right from `lg` up. The steps ask brand or agency (an agency also says whose website), the website, then a name and an email address, and confirm the address with a six-digit code before the report is made. Choices are lettered rows, one rust button moves on, Back sits under it, and one small line under every step says what the address is used for. No tick boxes.
- The free report page follows one order: the box, who uses the platform, the example report shown in the page (`ExampleEmbed`), what a report holds folded under it, the offer again on a rust panel, then the questions in two columns. The example opens large over the same page when clicked, and never leaves it.
- A finished report has a frame of its own (`ReportFrame`): a slim bar with one action, the report's parts down the side to jump between, and no site menu or footer of links. Each part opens on a sentence that states its finding in the report's own figures. Questions fold by what they are about. The example report at `/report/example` is the same page with made-up figures, and says so.
- The home page follows one order (`routes/index.tsx`): the head, whose last words are rust, over one sentence that ends on an AI tool's name and the two actions (trial in rust first, the free report in white); the product in a ruled strip of four tabs that take turns; who uses the platform; the four parts of the product, each a block with its words on one side and its screen on a panel on the other, the sides swapping and the panel taking turns between rust and grey; the AI tools; what 1,000 AI answers cost here and on other tools, on one chart; what AI tools say, under a plain heading; the free report's offer; the questions in two columns; one rust panel with the offer. One trial button at the top and one at the end.
- The free report's offer is one card (`ReportPitch`): the question, three ticks and the website field on white, the example report's first page tilted on rust. It stands before the home page's questions and opens once a visit in a window over the home page (`ReportPopup`): twelve seconds after the page or when the pointer leaves through the top, and not again for 14 days after it is closed or 30 after it is used.
- A report's PDF is the report page itself, saved from the browser's print window ("Save as PDF"), so the two never drift apart. In print the bar, the parts' list and the footer are left out, a rust band names the report at the top, a short rust rule opens each part, every folded group is opened, colours are kept, and the desktop's two-column rows are used on a page as wide as the desktop column. No card or row is cut across pages.
- hero: a centred head over the product in four tabs on `/`, a centred head over the box on the free report page, Banner on every other page · nav: a white bar of three menus with pictures, Pricing and two buttons · footer: five columns on white

## The product

- The site shows no screenshot of the product and no frame around it. Wherever the product appears it is HTML, from `src/components/citerank/product`, fed by the live demo's sample data in `src/data/product-preview.json` (`scripts/demo-data/export-preview.ts` writes it).
- A screen that stands on its own works: tabs change the screen, the four figures change the chart and the table, filters filter, the chart has a cursor. Inside a link it is drawn still, and cut to one height with a fade.
- Inside a screen the product keeps its own labels, in its own title case, and its own colours: `--color-chart-1` to `-9` for brands on a chart, `--color-mark-1` to `-9` for their marks, and `--color-good`, `--color-warn` and `--color-bad` for the tone of an answer. Those colours appear nowhere else on the site.
- Controls inside a screen stand 36 to 44px, as they do in the app.
- Every screen says it is sample data and links to the same screen in the live demo.

## Exports

The tokens are in `src/styles.css`; the class recipes built from them are in `src/components/citerank/v2/kit.tsx`.
