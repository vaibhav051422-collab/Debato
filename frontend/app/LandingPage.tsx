import Link from "next/link";

const exchangeLines = [
	{
		speaker: "You",
		text: "If the policy improves outcomes for most people, that should settle it.",
	},
	{
		speaker: "Skeptic economist",
		text: "Only after you define outcomes, time horizon, and who absorbs the cost.",
	},
	{
		speaker: "You",
		text: "Fine. Then argue the tradeoff without hiding behind abstraction.",
	},
];

const opponents = [
	{
		name: "Socrates",
		stance: "Questions every premise until your certainty starts to sweat.",
		accent: "from-[#29355d] via-[#4a6b8a] to-[#c7d7ea]",
		label: "cross-examines",
	},
	{
		name: "Skeptic economist",
		stance: "Speaks in incentives, tradeoffs, and the bill that arrives later.",
		accent: "from-[#5b1e36] via-[#8f3555] to-[#e5b6c3]",
		label: "prices your argument",
	},
	{
		name: "Idealist",
		stance: "Argues from what should be true, then dares you to catch up.",
		accent: "from-[#203f45] via-[#3f7d86] to-[#b8e1e5]",
		label: "raises the bar",
	},
];

function DebatePortrait({ kind }: { kind: "socrates" | "economist" | "idealist" }) {
	if (kind === "socrates") {
		return (
			<svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
				<circle cx="60" cy="60" r="56" fill="#f2e7d5" />
				<path d="M26 36c11-14 26-20 34-20s23 6 34 20v16c-8-5-18-8-34-8s-26 3-34 8V36z" fill="#d4c6a8" />
				<path d="M34 71c5-16 14-24 26-24s21 8 26 24c-7 11-16 17-26 17s-19-6-26-17z" fill="#d1b68f" />
				<path d="M44 45l-6 10M82 45l6 10" stroke="#6a5338" strokeWidth="3" strokeLinecap="round" />
				<circle cx="46" cy="58" r="4" fill="#243047" />
				<circle cx="74" cy="58" r="4" fill="#243047" />
				<path d="M48 76c4 5 8 7 12 7s8-2 12-7" stroke="#6a5338" strokeWidth="3" strokeLinecap="round" fill="none" />
				<path d="M44 88c8-4 24-4 32 0" stroke="#a48b63" strokeWidth="4" strokeLinecap="round" />
				<path d="M34 104h52" stroke="#4c5f71" strokeWidth="6" strokeLinecap="round" />
				<path d="M34 24c8-10 18-15 26-15s18 5 26 15" stroke="#97a9b7" strokeWidth="5" strokeLinecap="round" fill="none" />
			</svg>
		);
	}

	if (kind === "economist") {
		return (
			<svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
				<circle cx="60" cy="60" r="56" fill="#f7ede9" />
				<path d="M26 33c11-11 24-16 34-16s23 5 34 16v22c-9-4-20-6-34-6s-25 2-34 6V33z" fill="#8c3a56" />
				<circle cx="43" cy="57" r="10" fill="#f7ede9" stroke="#2c364a" strokeWidth="3" />
				<circle cx="77" cy="57" r="10" fill="#f7ede9" stroke="#2c364a" strokeWidth="3" />
				<path d="M53 57h14" stroke="#2c364a" strokeWidth="3" strokeLinecap="round" />
				<path d="M59 69c5 0 9 3 9 8 0 7-5 12-10 12s-10-5-10-12c0-5 4-8 11-8z" fill="#d7ad93" />
				<path d="M52 82h16l10 24H42l10-24z" fill="#3b4455" />
				<path d="M58 82c0 7 4 11 8 13" stroke="#d7ad93" strokeWidth="3" strokeLinecap="round" />
				<path d="M48 99h24" stroke="#d9c2b7" strokeWidth="4" strokeLinecap="round" />
				<path d="M34 102h52" stroke="#5d2740" strokeWidth="6" strokeLinecap="round" />
			</svg>
		);
	}

	return (
		<svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
			<circle cx="60" cy="60" r="56" fill="#eef6f2" />
			<path d="M25 40c9-12 21-18 35-18s26 6 35 18v16c-9-6-21-9-35-9s-26 3-35 9V40z" fill="#78b6b0" />
			<circle cx="60" cy="56" r="18" fill="#f6f1d9" />
			<path d="M60 26c8 7 11 14 11 22s-4 17-11 24c-7-7-11-16-11-24s3-15 11-22z" fill="#ffd56b" opacity="0.95" />
			<path d="M48 56c4-7 20-7 24 0" stroke="#32555b" strokeWidth="3" strokeLinecap="round" fill="none" />
			<circle cx="53" cy="59" r="3" fill="#32555b" />
			<circle cx="67" cy="59" r="3" fill="#32555b" />
			<path d="M50 78c4 4 8 6 10 6s6-2 10-6" stroke="#32555b" strokeWidth="3" strokeLinecap="round" fill="none" />
			<path d="M36 101h48" stroke="#517d80" strokeWidth="6" strokeLinecap="round" />
		</svg>
	);
}

function OpponentCard({
	name,
	stance,
	accent,
	label,
	kind,
}: {
	name: string;
	stance: string;
	accent: string;
	label: string;
	kind: "socrates" | "economist" | "idealist";
}) {
	return (
		<button
			type="button"
			className="persona-card group relative h-full w-full rounded-[2rem] border border-[#203243]/15 bg-[#fffaf1]/85 p-4 text-left shadow-[0_24px_60px_rgba(23,35,48,0.12)] outline-none transition focus-visible:ring-2 focus-visible:ring-[#2d4d68] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f2eadf]"
			aria-label={`${name}: ${stance}`}
		>
			<span className={`absolute inset-0 rounded-[2rem] bg-gradient-to-br ${accent} opacity-[0.12]`} aria-hidden="true" />
			<span className="relative flex h-full min-h-[16rem] flex-col justify-between overflow-hidden rounded-[1.45rem] border border-[#203243]/10 bg-[#f9f3ea] p-4">
				<span className="flex items-center justify-between gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.34em] text-[#425565]">
					<span>{label}</span>
					<span className="rounded-full border border-[#203243]/10 bg-white/70 px-2 py-1 text-[0.62rem] tracking-[0.22em] text-[#6b7783]">
						live voice
					</span>
				</span>
				<span className="persona-card-scene relative mx-auto mt-4 flex h-32 w-32 items-center justify-center rounded-full border border-[#203243]/10 bg-gradient-to-br from-white via-[#f8f0e5] to-[#e9dcd0] shadow-inner">
					<span className="absolute inset-3 rounded-full border border-dashed border-[#8c9aa5]/35" aria-hidden="true" />
					<span className="relative h-24 w-24" aria-hidden="true">
						<DebatePortrait kind={kind} />
					</span>
				</span>
				<span className="space-y-3">
					<span className="block text-2xl font-semibold tracking-tight text-[#1e2e3b]">{name}</span>
					<span className="block max-w-[18ch] text-sm leading-6 text-[#485968]">{stance}</span>
				</span>
				<span className="relative mt-3 block overflow-hidden rounded-[1.1rem] border border-[#203243]/10 bg-white/85 p-3 text-xs leading-5 text-[#4f5f6c] transition duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] group-focus-visible:[transform:rotateY(180deg)] motion-reduce:transition-none">
					<span className="block backface-hidden">Click to test the angle. The voice changes, but the stance stays sharp.</span>
					<span className="absolute inset-3 block rotate-y-180 backface-hidden rounded-[0.8rem] border border-[#203243]/10 bg-[#102233] p-3 text-[#edf4f8] shadow-inner">
						{name === "Socrates" && "He turns every answer into a better question."}
						{name === "Skeptic economist" && "He asks who pays, who wins, and what breaks next."}
						{name === "Idealist" && "He pushes for the version of the world worth defending."}
					</span>
				</span>
			</span>
		</button>
	);
}

export default function LandingPage() {
	return (
		<main className="min-h-screen overflow-x-clip bg-[#f2eadf] text-[#172433]">
			<section className="relative isolate px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
				<div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(35,57,89,0.16),_transparent_32%),radial-gradient(circle_at_80%_20%,_rgba(136,52,78,0.16),_transparent_26%),linear-gradient(180deg,_rgba(255,255,255,0.55),_rgba(255,255,255,0))]" />
				<div className="mx-auto flex min-h-[calc(100vh-2rem)] w-full max-w-7xl flex-col justify-between rounded-[2rem] border border-[#203243]/12 bg-[rgba(249,243,234,0.84)] shadow-[0_34px_100px_rgba(35,53,74,0.15)] backdrop-blur-[10px]">
					<div className="flex items-center justify-between border-b border-[#203243]/10 px-5 py-4 sm:px-8">
						<div>
							<p className="text-[0.65rem] font-semibold uppercase tracking-[0.45em] text-[#5f6e7d]">Arena</p>
							<p className="mt-2 max-w-md text-sm text-[#465766]">A live debate stage for people who want to sharpen their thinking out loud.</p>
						</div>
						<div className="hidden items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#5a6876] sm:flex">
							<span className="rounded-full border border-[#203243]/10 bg-white/70 px-3 py-2">mic hot</span>
							<span className="rounded-full border border-[#203243]/10 bg-white/70 px-3 py-2">clock running</span>
						</div>
					</div>

					<div className="grid flex-1 gap-8 px-5 py-8 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10 lg:py-10">
						<div className="space-y-8">
							<div className="space-y-5">
								<p className="inline-flex items-center gap-2 rounded-full border border-[#203243]/12 bg-white/80 px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.35em] text-[#516372]">
									<span className="h-2 w-2 rounded-full bg-[#8b3550] motion-safe:animate-pulse motion-reduce:animate-none" aria-hidden="true" />
									live voice sparring
								</p>
								<h1 className="max-w-xl text-5xl font-semibold tracking-[-0.06em] text-[#172433] sm:text-6xl lg:text-7xl" style={{ fontFamily: '"Iowan Old Style", "Palatino Linotype", "Book Antiqua", Georgia, serif' }}>
									Argue against a voice that actually takes a side.
								</h1>
								<p className="max-w-2xl text-lg leading-8 text-[#3f5260] sm:text-xl">
									Pick a topic, choose a persona, and talk under the clock. Socrates will press your definitions.
									A skeptic economist will price your claims. An idealist will make you defend the better world you say you want.
								</p>
							</div>

							<div className="flex flex-col gap-3 sm:flex-row">
								<Link
									href="/debate"
									className="inline-flex h-12 items-center justify-center rounded-full bg-[#172433] px-6 text-sm font-semibold text-[#f8f1e6] transition hover:bg-[#22364d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d4d68] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f2eadf]"
								>
									Enter the arena
								</Link>
								<a
									href="#opponents"
									className="inline-flex h-12 items-center justify-center rounded-full border border-[#203243]/15 bg-white/75 px-6 text-sm font-semibold text-[#213041] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d4d68] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f2eadf]"
								>
									Pick your opponent
								</a>
							</div>

							<div className="flex flex-wrap items-center gap-3 text-sm text-[#516372]">
								<span className="rounded-full border border-[#203243]/10 bg-white/65 px-4 py-2">Pick a topic</span>
								<span className="text-[#7b8a96]">→</span>
								<span className="rounded-full border border-[#203243]/10 bg-white/65 px-4 py-2">Choose a stance</span>
								<span className="text-[#7b8a96]">→</span>
								<span className="rounded-full border border-[#203243]/10 bg-white/65 px-4 py-2">Debate out loud</span>
							</div>
						</div>

						<div id="stage" className="relative">
							<div className="absolute -left-8 top-8 hidden h-28 w-28 rounded-full bg-[#27446b]/10 blur-3xl lg:block" aria-hidden="true" />
							<div className="absolute -right-4 bottom-10 hidden h-24 w-24 rounded-full bg-[#8b3550]/10 blur-3xl lg:block" aria-hidden="true" />
							<div className="relative rounded-[2rem] border border-[#203243]/12 bg-[#f9f3ea] p-4 shadow-[0_24px_70px_rgba(24,38,52,0.12)] sm:p-6">
								<div className="grid gap-4 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
									<article className="rounded-[1.6rem] border border-[#203243]/10 bg-[#fffaf3] p-4">
										<div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.28em] text-[#6a7885]">
											<span>You</span>
											<span className="rounded-full border border-[#203243]/10 bg-white px-2 py-1">open mic</span>
										</div>
										<div className="mt-4 rounded-[1.25rem] border border-dashed border-[#203243]/15 bg-white/80 p-4">
											<p className="text-sm font-medium uppercase tracking-[0.22em] text-[#7a8793]">Your line</p>
											<p className="mt-3 text-lg leading-8 text-[#1d2c3b]">
												“If you think that claim is obvious, say it plainly and defend it.”
											</p>
										</div>
										<div className="mt-4 flex items-center gap-3 text-sm text-[#586874]">
											<span className="h-2.5 w-2.5 rounded-full bg-[#8b3550] motion-safe:animate-pulse motion-reduce:animate-none" aria-hidden="true" />
											speaking now
										</div>
									</article>

									<div className="flex flex-col items-center gap-3 py-2 text-center lg:px-2">
										<div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-[#203243]/12 bg-white/80 shadow-inner">
											<svg viewBox="0 0 100 100" className="h-24 w-24" aria-hidden="true">
												<circle cx="50" cy="50" r="38" fill="none" stroke="#d8cbb7" strokeWidth="8" />
												<circle cx="50" cy="50" r="38" fill="none" stroke="#203243" strokeWidth="8" strokeDasharray="72 238" className="origin-center -rotate-90 motion-safe:animate-[spin_9s_linear_infinite] motion-reduce:animate-none" />
												<path d="M50 24v16" stroke="#203243" strokeWidth="4" strokeLinecap="round" />
												<path d="M50 50l16 10" stroke="#8b3550" strokeWidth="4" strokeLinecap="round" />
												<circle cx="50" cy="50" r="4" fill="#203243" />
											</svg>
											<span className="absolute bottom-2 rounded-full bg-[#172433] px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-[#f8f1e6]">
												02:14
											</span>
										</div>
										<div className="max-w-[12rem] text-sm leading-6 text-[#506272]">
											The clock is part of the argument. Hesitation counts.
										</div>
									</div>

									<article className="rounded-[1.6rem] border border-[#203243]/10 bg-[#f4ece5] p-4">
										<div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.28em] text-[#6a7885]">
											<span>Opponent</span>
											<span className="rounded-full border border-[#203243]/10 bg-white px-2 py-1">on voice</span>
										</div>
										<div className="mt-4 rounded-[1.25rem] border border-dashed border-[#203243]/15 bg-white/80 p-4">
											<p className="text-sm font-medium uppercase tracking-[0.22em] text-[#7a8793]">Their reply</p>
											<p className="mt-3 text-lg leading-8 text-[#1d2c3b]">
												“That sounds neat. Which assumption survives contact with reality?”
											</p>
										</div>
										<div className="mt-4 flex items-center gap-3 text-sm text-[#586874]">
											<span className="h-2.5 w-2.5 rounded-full bg-[#2d4d68] motion-safe:animate-pulse motion-reduce:animate-none" aria-hidden="true" />
											voice reply
										</div>
									</article>
								</div>

								<div className="mt-4 grid gap-3 border-t border-[#203243]/10 pt-4 sm:grid-cols-3">
									{exchangeLines.map((line, index) => (
										<div key={`${line.speaker}-${index}`} className="rounded-[1.1rem] border border-[#203243]/10 bg-white/75 p-3">
											<p className="text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-[#788592]">{line.speaker}</p>
											<p className="mt-2 text-sm leading-6 text-[#314252]">{line.text}</p>
										</div>
									))}
								</div>
							</div>
						</div>
					</div>

					<section id="opponents" className="border-t border-[#203243]/10 px-5 py-8 sm:px-8">
						<div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
							<div>
								<p className="text-[0.7rem] font-semibold uppercase tracking-[0.38em] text-[#5f6e7d]">Choose your foil</p>
								<h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-[#172433] sm:text-3xl">
									Three opponents, three ways to get challenged.
								</h2>
							</div>
							<p className="max-w-xl text-sm leading-6 text-[#4b5d6b]">
								Each persona has a distinct voice, a distinct style of pressure, and a distinct failure mode for your argument.
							</p>
						</div>

						<div className="mt-6 grid gap-4 md:grid-cols-3">
							<OpponentCard name={opponents[0].name} stance={opponents[0].stance} accent={opponents[0].accent} label={opponents[0].label} kind="socrates" />
							<OpponentCard name={opponents[1].name} stance={opponents[1].stance} accent={opponents[1].accent} label={opponents[1].label} kind="economist" />
							<OpponentCard name={opponents[2].name} stance={opponents[2].stance} accent={opponents[2].accent} label={opponents[2].label} kind="idealist" />
						</div>
					</section>
				</div>
			</section>
		</main>
	);
}