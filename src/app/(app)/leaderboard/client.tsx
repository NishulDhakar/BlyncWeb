import Link from "next/link";
import { Gamepad2, Trophy } from "lucide-react";
import type { LeaderboardEntry } from "@/features/leaderboard/actions";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface LeaderboardClientProps {
    data: LeaderboardEntry[];
    gameId: string;
    currentUserId?: string;
    /** The signed-in user's entry when they are outside the visible list. */
    outsideEntry?: LeaderboardEntry | null;
}

export const GAME_TABS = [
    { value: "overall", label: "Overall" },
    { value: "switch-challenge", label: "Switch" },
    { value: "grid-challenge", label: "Grid" },
    { value: "digit-challenge", label: "Digit" },
    { value: "deductive-challenge", label: "Deductive" },
    { value: "motion-challenge", label: "Motion" },
    { value: "inductive-challenge", label: "Inductive" },
];

const initial = (name: string | null) => (name?.trim().charAt(0) || "?").toUpperCase();

function PlayerAvatar({ entry, className }: { entry: LeaderboardEntry; className?: string }) {
    return (
        <Avatar className={cn("shrink-0", className)}>
            <AvatarImage src={entry.image || undefined} alt="" className="object-cover" />
            <AvatarFallback className="bg-primary/10 font-semibold text-primary">
                {initial(entry.name)}
            </AvatarFallback>
        </Avatar>
    );
}

function Podium({ top3, currentUserId }: { top3: LeaderboardEntry[]; currentUserId?: string }) {
    // Visual order: 2nd, 1st, 3rd
    const order = [top3[1], top3[0], top3[2]];
    return (
        <ol className="mb-8 grid grid-cols-3 items-end gap-3 sm:gap-5" aria-label="Top three players">
            {order.map((entry) => {
                const first = entry.rank === 1;
                const isYou = !!currentUserId && entry.userId === currentUserId;
                return (
                    <li
                        key={entry.userId}
                        className={cn(
                            "flex flex-col items-center rounded-2xl border bg-card px-2 pb-4 pt-5 text-center sm:px-4",
                            first ? "border-primary/40 pb-6 pt-7 shadow-sm sm:pb-7" : "border-border",
                        )}
                    >
                        <span
                            className={cn(
                                "mb-3 flex size-7 items-center justify-center rounded-full text-sm font-bold",
                                first ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground",
                            )}
                        >
                            {entry.rank}
                        </span>
                        <PlayerAvatar entry={entry} className={first ? "size-16 sm:size-20" : "size-12 sm:size-16"} />
                        <p className="mt-3 w-full truncate text-sm font-semibold text-foreground" title={entry.name || "Anonymous"}>
                            {(entry.name || "Anonymous").split(" ")[0]}
                            {isYou && <span className="ml-1 text-xs font-medium text-primary">(you)</span>}
                        </p>
                        <p className="mt-0.5 font-mono text-sm font-bold tabular-nums text-foreground">
                            {entry.score.toLocaleString()}
                            <span className="ml-1 text-xs font-normal text-muted-foreground">pts</span>
                        </p>
                    </li>
                );
            })}
        </ol>
    );
}

function Row({ entry, isYou }: { entry: LeaderboardEntry; isYou: boolean }) {
    return (
        <li
            className={cn(
                "flex items-center justify-between gap-3 border-b border-border px-4 py-3 last:border-0 sm:px-6",
                isYou && "bg-primary/5",
            )}
        >
            <div className="flex min-w-0 items-center gap-3">
                <span className="w-8 shrink-0 text-center text-sm font-semibold tabular-nums text-muted-foreground">
                    {entry.rank}
                </span>
                <PlayerAvatar entry={entry} className="size-9" />
                <span className={cn("truncate text-sm font-medium", isYou ? "text-primary" : "text-foreground")}>
                    {entry.name || "Anonymous"}
                </span>
                {isYou && (
                    <span className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                        You
                    </span>
                )}
            </div>
            <span className="shrink-0 font-mono text-sm font-bold tabular-nums text-foreground sm:text-base">
                {entry.score.toLocaleString()}
                <span className="ml-1 text-xs font-normal text-muted-foreground">pts</span>
            </span>
        </li>
    );
}

export default function LeaderboardClient({ data, gameId, currentUserId, outsideEntry }: LeaderboardClientProps) {
    const activeTab = GAME_TABS.find((t) => t.value === gameId) ?? GAME_TABS[0];
    const showPodium = data.length >= 3;
    const listed = showPodium ? data.slice(3) : data;
    const you = currentUserId ? data.find((e) => e.userId === currentUserId) ?? outsideEntry ?? null : null;

    return (
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
            <header className="mb-8">
                <p className="text-xs font-semibold uppercase tracking-widest text-primary">Leaderboard</p>
                <h1 className="mt-2 flex items-center gap-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                    <Trophy aria-hidden="true" className="size-7 text-primary" />
                    Top scores on Blync
                </h1>
                <p className="mt-3 max-w-xl text-muted-foreground">
                    Only each player&apos;s best score per game counts. Overall adds up the best score from every game.
                </p>
            </header>

            <nav aria-label="Leaderboard game" className="-mx-4 mb-8 overflow-x-auto px-4 sm:mx-0 sm:px-0">
                <ul className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
                    {GAME_TABS.map(({ value, label }) => {
                        const active = value === activeTab.value;
                        return (
                            <li key={value}>
                                <Link
                                    href={value === "overall" ? "/leaderboard" : `/leaderboard?game=${value}`}
                                    scroll={false}
                                    aria-current={active ? "page" : undefined}
                                    className={cn(
                                        "inline-flex rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                                        active
                                            ? "border-primary bg-primary text-primary-foreground"
                                            : "border-border bg-card text-muted-foreground hover:text-foreground",
                                    )}
                                >
                                    {label}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {data.length === 0 ? (
                <div className="flex flex-col items-center rounded-2xl border border-dashed border-border px-6 py-20 text-center">
                    <Gamepad2 aria-hidden="true" className="mb-4 size-10 text-muted-foreground" />
                    <p className="text-lg font-semibold text-foreground">
                        {gameId === "overall" ? "No scores yet" : `No ${activeTab.label} scores yet`}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">Finish a round to take the first spot.</p>
                    <Link
                        href="/games"
                        className="mt-6 inline-flex rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
                    >
                        Browse games
                    </Link>
                </div>
            ) : (
                <>
                    {showPodium && <Podium top3={data.slice(0, 3)} currentUserId={currentUserId} />}

                    {listed.length > 0 && (
                        <section aria-label={`${activeTab.label} rankings`} className="overflow-hidden rounded-2xl border border-border bg-card">
                            <div className="flex items-center justify-between border-b border-border bg-secondary/50 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground sm:px-6">
                                <span>Rank · Player</span>
                                <span>Score</span>
                            </div>
                            <ol>
                                {listed.map((entry) => (
                                    <Row key={entry.userId} entry={entry} isYou={!!currentUserId && entry.userId === currentUserId} />
                                ))}
                            </ol>
                        </section>
                    )}

                    {outsideEntry && (
                        <section aria-label="Your position" className="mt-4 overflow-hidden rounded-2xl border border-primary/30 bg-card">
                            <ol>
                                <Row entry={outsideEntry} isYou />
                            </ol>
                        </section>
                    )}

                    {!you && !currentUserId && (
                        <p className="mt-6 text-center text-sm text-muted-foreground">
                            <Link href="/login?redirect=/leaderboard" className="font-semibold text-primary hover:underline">
                                Sign in
                            </Link>{" "}
                            to see where you rank.
                        </p>
                    )}
                </>
            )}
        </div>
    );
}
