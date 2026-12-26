import { Link, createFileRoute } from '@tanstack/react-router'
import { Github, Linkedin, Mail } from 'lucide-react'
import { WingLab } from '@/components/WingLab'
import { img, profile } from '@/lib/site'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <>
      <section className="relative z-10 mx-auto flex min-h-[84vh] max-w-6xl flex-col items-center justify-center px-6 pb-12 pt-32 text-center">
        <h1 className="display text-[clamp(2.6rem,6.4vw,5.25rem)] font-extrabold leading-[1]">
          <span className="name-line">
            <span className="name-gradient name-rise" style={{ animationDelay: '0.1s' }}>
              Muckund Sharma
            </span>
          </span>
        </h1>
        <div className="fade-in">
          <p className="wide mt-6 text-base font-semibold text-white sm:text-lg">
            Mechanical Engineering
          </p>
          <div className="mt-3 flex items-center justify-center gap-3">
            {profile.schoolLogo && (
              <img
                src={img(profile.schoolLogo)}
                alt=""
                aria-hidden="true"
                className="h-6 w-auto"
              />
            )}
            <p className="text-steel-400">{profile.school}</p>
          </div>
        </div>
        <div
          className="fade-in mt-10 flex items-center justify-center gap-5 text-steel-300"
          style={{ animationDelay: '150ms' }}
        >
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-white"
          >
            <Linkedin size={26} />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-white"
          >
            <Github size={26} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="hover:text-white"
          >
            <Mail size={28} />
          </a>
          <Link
            to="/projects"
            className="ml-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink-950 hover:bg-sky-400"
          >
            View projects
          </Link>
        </div>
      </section>

      <WingLab />

      <section className="relative z-10 mx-auto max-w-6xl px-6 pb-24">
        <div className="rounded-2xl border border-white/10 bg-ink-950/60 p-8 backdrop-blur-md md:p-14">
          <h2 className="display max-w-2xl text-3xl font-bold text-white md:text-5xl">
            Let's talk about what you're building.
          </h2>
          <p className="mt-4 max-w-xl text-lg">
            I'm available for co-op roles in aerospace, structures, and
            mechanical design.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink-950 hover:bg-sky-400"
            >
              Get in touch
            </Link>
            <Link
              to="/projects"
              className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              See my projects
            </Link>
          </div>
        </div>
      </section>

    </>
  )
}
