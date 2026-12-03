
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  Link2,
  Palette,
  Smartphone,
} from "lucide-react";
import {
  FaInstagram,
  FaYoutube,
  FaTiktok,
} from "react-icons/fa6";

const steps = [
  {
    number: "01",
    title: "Create your page",
    description:
      "Choose a username and add your name, profile photo and bio.",
  },
  {
    number: "02",
    title: "Add your links",
    description:
      "Bring your website, social profiles and favourite links together.",
  },
  {
    number: "03",
    title: "Share your page",
    description:
      "Publish your page and give people one simple link to find you.",
  },
];

const features = [
  {
    icon: Link2,
    title: "Your links, together",
    description:
      "Keep your website, social profiles and other important links in one place.",
  },
  {
    icon: Palette,
    title: "Make it yours",
    description:
      "Personalize your page with themes, colours and profile details.",
  },
  {
    icon: Smartphone,
    title: "Easy to manage",
    description:
      "Add, edit and rearrange links with a live preview as you work.",
  },
];

function ProfilePreview() {
  return (
    <div className="mx-auto w-full max-w-[390px] rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5">
      <div className="flex items-center justify-between border-b border-border pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Link2 size={15} />
          </span>
          <span className="text-sm font-semibold">LinkSpace</span>
        </div>
        <span className="text-xs text-muted">Your page</span>
      </div>

      <div className="px-2 py-5 text-center sm:py-6">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary-100 text-lg font-semibold text-primary-700">
          JD
        </div>

        <h2 className="mt-3 text-base font-semibold tracking-tight">
          Jordan Davis
        </h2>
        <p className="mt-0.5 text-xs text-muted">@jordandavis</p>

        <p className="mx-auto mt-2 max-w-[250px] text-xs leading-5 text-muted sm:text-sm">
          Designer and creator. Sharing the things I make and love.
        </p>

        <div className="mx-auto mt-5 max-w-[290px] space-y-2.5 text-left">
          <a
            href="#how-it-works"
            className="flex min-h-11 items-center gap-3 rounded-lg border border-border px-3.5 py-2.5 text-sm font-medium transition hover:bg-muted-background"
          >
            <Globe size={16} className="shrink-0 text-muted" />
            My website
            <ArrowUpRight size={14} className="ml-auto text-muted" />
          </a>

          <a
            href="#how-it-works"
            className="flex min-h-11 items-center gap-3 rounded-lg border border-border px-3.5 py-2.5 text-sm font-medium transition hover:bg-muted-background"
          >
            <FaInstagram size={16} className="shrink-0 text-muted" />
            Instagram
            <ArrowUpRight size={14} className="ml-auto text-muted" />
          </a>

          <a
            href="#how-it-works"
            className="flex min-h-11 items-center gap-3 rounded-lg border border-border px-3.5 py-2.5 text-sm font-medium transition hover:bg-muted-background"
          >
            <FaYoutube size={16} className="shrink-0 text-muted" />
            YouTube
            <ArrowUpRight size={14} className="ml-auto text-muted" />
          </a>

          <a
            href="#how-it-works"
            className="flex min-h-11 items-center gap-3 rounded-lg border border-border px-3.5 py-2.5 text-sm font-medium transition hover:bg-muted-background"
          >
            <FaTiktok size={16} className="shrink-0 text-muted" />
            TikTok
            <ArrowUpRight size={14} className="ml-auto text-muted" />
          </a>
        </div>
      </div>

      <div className="border-t border-border pt-3 text-center">
        <span className="text-[10px] font-medium tracking-[0.14em] text-muted">
          MADE WITH LINKSPACE
        </span>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      
{/* Navigation */}
<header className="border-b border-border bg-card">
  <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-4 sm:h-16 sm:px-8">
    <Link
      href="/"
      className="flex shrink-0 items-center gap-2"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground sm:h-9 sm:w-9">
        <Link2 size={16} />
      </span>

      <span className="text-base font-bold tracking-tight sm:text-lg">
        LinkSpace
      </span>
    </Link>

    <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
      <Link
        href="/login"
        className="rounded-lg px-2.5 py-2 text-xs font-medium text-foreground transition hover:bg-muted-background sm:px-3 sm:text-sm"
      >
        Log in
      </Link>

      <Link
        href="/signup"
        className="rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition hover:bg-primary-700 sm:px-4 sm:py-2.5 sm:text-sm"
      >
        Get started
      </Link>
    </div>
  </nav>
</header>


      {/* Hero */}
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:py-20">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-primary">
              YOUR LINKS, YOUR SPACE
            </p>

            <h1 className="mt-5 text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-[3.25rem]">
              Your online presence, in one simple link.
            </h1>

            <p className="mt-5 max-w-lg text-base leading-7 text-muted sm:text-lg sm:leading-8">
              Create a personal page for your content, social profiles and
              important links. Bring everything together and share it
              wherever you connect with people.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/signup"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary-700"
              >
                Create your page
                <ArrowRight size={16} />
              </Link>

              <a
                href="#how-it-works"
                className="inline-flex min-h-11 items-center rounded-lg px-3 py-3 text-sm font-medium text-foreground transition hover:bg-muted-background"
              >
                See how it works
              </a>
            </div>
          </div>

          <div className="w-full">
            <ProfilePreview />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="border-b border-border bg-card">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-primary">
              HOW IT WORKS
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Up and running in three steps.
            </h2>
          </div>

          <div className="mt-10 grid gap-8 sm:grid-cols-2 md:grid-cols-3 md:gap-10">
            {steps.map((step) => (
              <div key={step.number} className="border-t border-border pt-5">
                <span className="text-xs font-semibold tracking-wider text-muted">
                  {step.number}
                </span>

                <h3 className="mt-3 text-lg font-semibold">
                  {step.title}
                </h3>

                <p className="mt-2 max-w-sm text-sm leading-7 text-muted">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Details */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-primary">
              THE DETAILS
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Everything you need to get started.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div key={feature.title} className="min-w-0">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted-background text-foreground">
                    <Icon size={19} />
                  </div>

                  <h3 className="mt-4 text-base font-semibold">
                    {feature.title}
                  </h3>

                  <p className="mt-2 max-w-sm text-sm leading-7 text-muted">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-card">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-14 sm:px-8 sm:py-16 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Give your links a home.
            </h2>

            <p className="mt-3 text-base leading-7 text-muted">
              Create your page, add what matters and share it with the
              world.
            </p>
          </div>

          <Link
            href="/signup"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary-700"
          >
            Get started
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-background">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-10 border-b border-border py-10 sm:grid-cols-2 sm:items-start">
            <div>
              <Link href="/" className="inline-flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Link2 size={17} />
                </span>
                <span className="text-base font-bold tracking-tight">
                  LinkSpace
                </span>
              </Link>

              <p className="mt-3 max-w-xs text-sm leading-6 text-muted">
                A simple home for everything you want to share.
              </p>
            </div>

            <div className="flex flex-wrap gap-x-10 gap-y-6 sm:justify-end">
              <div className="flex flex-col gap-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Explore
                </p>
                <Link
                  href="#how-it-works"
                  className="text-sm text-foreground transition hover:text-primary"
                >
                  How it works
                </Link>
                <Link
                  href="/signup"
                  className="text-sm text-foreground transition hover:text-primary"
                >
                  Get started
                </Link>
              </div>

              <div className="flex flex-col gap-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Account
                </p>
                <Link
                  href="/login"
                  className="text-sm text-foreground transition hover:text-primary"
                >
                  Log in
                </Link>
                <Link
                  href="/signup"
                  className="text-sm text-foreground transition hover:text-primary"
                >
                  Sign up
                </Link>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-3 py-5 text-xs text-muted sm:flex-row">
            <p>© {new Date().getFullYear()} LinkSpace. All rights reserved.</p>
            <p>Your links, your space.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
