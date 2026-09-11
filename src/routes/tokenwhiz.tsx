import { createFileRoute, Link } from "@tanstack/react-router";
import logoAsset from "@/assets/tokenup-mascot-dollar.png";
import vinanAvatar from "@/assets/tokenwhiz-vinan.png.asset.json";
import srinivasAvatar from "@/assets/tokenwhiz-srinivas.png.asset.json";

export const Route = createFileRoute("/tokenwhiz")({
  head: () => ({
    meta: [
      { title: "TokenWhiz — Meet the creators of TokenzUp" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      {
        name: "description",
        content:
          "TokenWhiz is the team behind TokenzUp. Meet Srinivas Kunnavakkam Vinchimoor and Vinan Adhikesavan, the high school creators teaching teens how AI actually works.",
      },
      { property: "og:title", content: "TokenWhiz — Meet the creators of TokenzUp" },
      {
        property: "og:description",
        content:
          "Meet Srinivas Kunnavakkam Vinchimoor and Vinan Adhikesavan, the creators of TokenzUp.",
      },
    ],
  }),
  component: TokenWhiz,
});

const CREATORS = [
  {
    name: "Srinivas Kunnavakkam Vinchimoor",
    grade: "Senior",
    school: "Moreau Catholic High School",
    location: "Hayward, CA",
    avatar: srinivasAvatar.url,
  },
  {
    name: "Vinan Adhikesavan",
    grade: "Sophomore",
    school: "The College Preparatory School",
    location: "Oakland, CA",
    avatar: vinanAvatar.url,
  },
];

function TokenWhiz() {
  return (
    <div className="relative min-h-screen">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-16 -top-24 size-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -right-20 top-1/3 size-80 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="relative mx-auto w-full max-w-[440px] px-4 py-5">
        <header className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <img
              src={logoAsset}
              alt="TokenzUp coin mascot"
              width={36}
              height={36}
              className="size-9 rounded-full object-cover shadow-sm"
            />
            <span className="font-display text-lg font-semibold">TokenzUp</span>
          </Link>
          <Link
            to="/"
            className="depth-card rounded-full px-4 py-1.5 text-sm font-semibold transition-all active:scale-95 active:depth-button-active"
          >
            ← Back
          </Link>
        </header>

        <div className="mt-8 text-center">
          <span className="rounded-full bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary ring-1 ring-primary/20">
            Made by TokenWhiz
          </span>
          <h1 className="mt-3 font-display text-3xl font-semibold leading-tight">
            The brains behind the tokens 🧠
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Two high schoolers who got tired of watching friends burn tokens on
            mid prompts. So they built TokenzUp.
          </p>
        </div>

        <div className="mt-8 space-y-4 pb-10">
          {CREATORS.map((c) => (
            <div
              key={c.name}
              className="depth-elevated flex items-center gap-4 rounded-3xl p-5"
            >
              <img
                src={c.avatar}
                alt={`Goofy TokenzUp coin avatar for ${c.name}`}
                width={88}
                height={88}
                loading="lazy"
                className="size-22 shrink-0 rounded-full bg-primary/5 object-cover ring-2 ring-primary/20 shadow-sm"
              />
              <div className="min-w-0">
                <h2 className="font-display text-lg font-semibold">{c.name}</h2>
                <p className="text-sm font-semibold text-primary">{c.grade}</p>
                <p className="mt-0.5 text-sm leading-snug text-muted-foreground">
                  {c.school}
                </p>
                <p className="text-xs text-muted-foreground">{c.location}</p>
              </div>
            </div>
          ))}

          <div className="depth-card rounded-3xl border-dashed border-primary/40 bg-primary/5 p-5 text-center">
            <p className="font-display text-base font-semibold">
              TokenWhiz = the duo. TokenzUp = the app. 🪙
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Now go save some tokens.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
