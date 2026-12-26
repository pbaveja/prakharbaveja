import Image from 'next/image'
import Link from 'next/link'
import clsx from 'clsx'

import { ArticleStats, ArticleStatsProvider } from '@/components/ArticleStats'
import { Button } from '@/components/Button'
import { Band } from '@/components/Frame'
import { JsonLd } from '@/components/JsonLd'
import { PinnedLabel } from '@/components/PinnedLabel'
import {
  GitHubIcon,
  LinkedInIcon,
  EmailIcon,
  PhoneIcon,
} from '@/components/SocialIcons'
import pinnedArticle from '@/content/pinned-article.json'
import avatarImage from '@/images/avatarPrakharSmallBlack.jpeg'
import logoGoogle from '@/images/logos/google.svg'
import logoYourSpace from '@/images/logos/yourspace.png'
import logoHubhopper from '@/images/logos/hubhopper.png'
import logoTalentBrew from '@/images/logos/talentbrew.png'
// import image1 from '@/images/photos/image-1.jpg'
// import image2 from '@/images/photos/image-2.jpg'
// import image3 from '@/images/photos/image-3.jpg'
// import image4 from '@/images/photos/image-4.jpg'
// import image5 from '@/images/photos/image-5.jpg'
import { getAllArticles } from '@/lib/articles'
import { siteJsonLd } from '@/lib/jsonLd'
import { selectHomeArticles } from '@/lib/pinnedArticle'
import { SITE_DESCRIPTION } from '@/lib/site'
import { formatDate } from '@/lib/formatDate'

function MailIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M2.75 7.75a3 3 0 0 1 3-3h12.5a3 3 0 0 1 3 3v8.5a3 3 0 0 1-3 3H5.75a3 3 0 0 1-3-3v-8.5Z"
        className="fill-zinc-100 stroke-zinc-400 dark:fill-zinc-100/10 dark:stroke-zinc-500"
      />
      <path
        d="m4 6 6.024 5.479a2.915 2.915 0 0 0 3.952 0L20 6"
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
    </svg>
  )
}

function ArrowDownIcon(props) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4.75 8.75 8 12.25m0 0 3.25-3.5M8 12.25v-8.5"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ArrowRightIcon(props) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path
        d="M8.75 3.75 12.25 8m0 0-3.5 4.25M12.25 8h-8.5"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ArticleMeta({ article, className }) {
  return (
    <div
      className={clsx('flex flex-wrap gap-x-2 text-2xs text-muted', className)}
    >
      <time dateTime={article.date}>{formatDate(article.date)}</time>
      <span aria-hidden="true">·</span>
      <ArticleStats
        slug={article.slug}
        showComments={article.comments !== 'off'}
      />
    </div>
  )
}

function PinnedArticle({ article }) {
  return (
    <Band>
      {/* Same columns as the lists below, so the description lines up with Work. */}
      <Link
        href={`/articles/${article.slug}`}
        className="group grid grid-cols-1 gap-y-4 py-8 lg:grid-cols-[1.55fr_1fr]"
      >
        <div className="px-5 sm:px-8">
          <PinnedLabel />
          <h2 className="mt-3.5 text-balance font-serif text-[1.625rem] leading-tight tracking-[-0.02em] text-heading sm:text-4xl sm:leading-tight">
            <span className="title-link">{article.title}</span>
          </h2>
          <ArticleMeta article={article} className="mt-2.5" />
        </div>
        <p className="max-w-2xl px-5 font-serif text-[0.9375rem] leading-6 text-muted sm:px-8 lg:pt-[2.125rem]">
          {article.description}
        </p>
      </Link>
    </Band>
  )
}

function ArticleRow({ article, index }) {
  return (
    <li className="border-t border-rule">
      <Link href={`/articles/${article.slug}`} className="group flex py-4">
        <span
          aria-hidden="true"
          className="w-10 flex-none pt-1 text-2xs tabular-nums text-muted transition-colors group-hover:text-accent"
        >
          {String(index + 1).padStart(2, '0')}
        </span>
        <div className="min-w-0">
          <h3 className="font-serif text-[1.1875rem] leading-snug tracking-[-0.01em] text-heading">
            <span className="title-link">{article.title}</span>
          </h3>
          <ArticleMeta article={article} className="mt-1" />
        </div>
      </Link>
    </li>
  )
}

function WritingList({ articles, total }) {
  return (
    <section className="px-5 py-8 sm:px-8">
      <h2 className="label">Latest writing</h2>
      <ol className="mt-5">
        {articles.map((article, index) => (
          <ArticleRow key={article.slug} article={article} index={index} />
        ))}
      </ol>
      <Button href="/articles" className="mt-5">
        Read all writing ({total})
        <ArrowRightIcon className="h-4 w-4 stroke-current" />
      </Button>
    </section>
  )
}

function SocialLink({ icon: Icon, ...props }) {
  return (
    <Link className="group -m-1 p-1" {...props}>
      <Icon className="h-6 w-6 fill-muted transition-colors group-hover:fill-accent" />
    </Link>
  )
}

function Newsletter() {
  return (
    <form
      action="/thank-you"
      className="border-t border-rule px-5 py-8 sm:px-8"
    >
      <h2 className="label flex items-center">
        <MailIcon className="h-6 w-6 flex-none" />
        <span className="ml-3">Stay up to date</span>
      </h2>
      <p className="mt-2 text-sm">
        Get notified when I publish something new, and unsubscribe at any time.
      </p>
      <div className="mt-6 flex">
        <input
          type="email"
          placeholder="Email address"
          aria-label="Email address"
          required
          className="min-w-0 flex-auto appearance-none rounded-none border border-rule bg-transparent px-3 py-2 text-sm text-heading placeholder:text-muted focus:border-accent focus:outline-none"
        />
        <Button type="submit" className="ml-4 flex-none">
          Join
        </Button>
      </div>
    </form>
  )
}

function Role({ role }) {
  let startLabel =
    typeof role.start === 'string' ? role.start : role.start.label
  let startDate =
    typeof role.start === 'string' ? role.start : role.start.dateTime

  let endLabel = typeof role.end === 'string' ? role.end : role.end.label
  let endDate = typeof role.end === 'string' ? role.end : role.end.dateTime

  return (
    <li className="grid grid-cols-[auto_1fr_auto] items-center gap-x-3 border-t border-rule py-3.5">
      <div className="flex h-8 w-8 flex-none items-center justify-center border border-rule bg-white">
        <Image src={role.logo} alt="" className="h-5 w-5" unoptimized />
      </div>
      <dl className="min-w-0">
        <dt className="sr-only">Company</dt>
        <dd className="font-serif text-[1.0625rem] leading-snug text-heading">
          {role.company}
        </dd>
        <dt className="sr-only">Role</dt>
        <dd className="text-2xs text-muted">{role.title}</dd>
      </dl>
      <dt className="sr-only">Date</dt>
      <dd
        className="flex-none whitespace-nowrap text-2xs text-muted"
        aria-label={`${startLabel} until ${endLabel}`}
      >
        <time dateTime={startDate}>{startLabel}</time>{' '}
        <span aria-hidden="true">–</span>{' '}
        <time dateTime={endDate}>{endLabel}</time>
      </dd>
    </li>
  )
}

function Resume() {
  let resume = [
    {
      company: 'Google',
      title: 'Software Engineer',
      logo: logoGoogle,
      start: '2025',
      end: {
        label: 'Present',
        dateTime: new Date().getFullYear().toString(),
      },
    },
    {
      company: 'Hubhopper',
      title: 'Software Engineer → Head of Tech',
      logo: logoHubhopper,
      start: '2019',
      end: '2025',
    },
    {
      company: 'Talent Brew',
      title: 'Founder',
      logo: logoTalentBrew,
      start: '2024',
      end: {
        label: 'Present',
        dateTime: new Date().getFullYear().toString(),
      },
    },
    {
      company: 'YourSpace',
      title: 'Technical Consultant',
      logo: logoYourSpace,
      start: '2021',
      end: '2023',
    },
  ]

  return (
    <section className="border-t border-rule px-5 py-8 sm:px-8 lg:border-l lg:border-t-0">
      <h2 className="label">Work</h2>
      <ol className="mt-5">
        {resume.map((role, roleIndex) => (
          <Role key={roleIndex} role={role} />
        ))}
      </ol>
      <Button href="https://cv.prakharbaveja.com" className="mt-5">
        Download CV
        <ArrowDownIcon className="h-4 w-4 stroke-current" />
      </Button>
    </section>
  )
}

function Photos() {
  let rotations = ['rotate-2', '-rotate-2', 'rotate-2', 'rotate-2', '-rotate-2']

  return (
    <div className="mt-16 sm:mt-20">
      <div className="-my-4 flex justify-center gap-5 overflow-hidden py-4 sm:gap-8">
        {[image1, image2, image3, image4, image5].map((image, imageIndex) => (
          <div
            key={image.src}
            className={clsx(
              'relative aspect-[9/10] w-44 flex-none overflow-hidden rounded-xl bg-zinc-100 sm:w-72 sm:rounded-2xl dark:bg-zinc-800',
              rotations[imageIndex % rotations.length],
            )}
          >
            <Image
              src={image}
              alt=""
              sizes="(min-width: 640px) 18rem, 11rem"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default async function Home() {
  let allArticles = await getAllArticles()
  let { pinned, latest } = selectHomeArticles(
    allArticles,
    pinnedArticle.slug,
    5,
  )
  let shown = pinned ? [pinned, ...latest] : latest

  return (
    <>
      <JsonLd data={siteJsonLd(SITE_DESCRIPTION)} />
      <Band className="px-5 py-10 sm:px-8 sm:py-14">
        <Image
          src={avatarImage}
          alt=""
          sizes="4rem"
          className="h-16 w-16 object-cover"
          priority
        />
        <div className="mt-6 max-w-3xl">
          <h1 className="title sm:text-5xl">Prakhar Baveja</h1>
          <div className="mt-6 text-sm sm:text-base">
            <p>
              <span className="text-accent">$</span>{' '}
              <span className="text-muted">cat tldr.md</span>
            </p>
            <p className="mt-2">Welcome to my corner on the web.</p>
            <p className="mt-2">
              This is where I write about the software I build, the bugs that
              humble me, and what I learn along the way — mostly it&apos;s the
              output of my brain working through side projects, stray technical
              obsessions, and ideas that wouldn&apos;t leave me alone, plus the
              occasional whimsical detour into why the world works the way it
              does, and how much of that comes down to the tech we built to get
              here.
            </p>
          </div>
          <div className="mt-6 flex gap-6">
            {/* <SocialLink href="#" aria-label="Follow on X" icon={XIcon} /> */}
            <SocialLink
              href="https://github.com/pbaveja"
              aria-label="Follow on GitHub"
              icon={GitHubIcon}
            />
            <SocialLink
              href="https://www.linkedin.com/in/prakhar-baveja-244907106"
              aria-label="Find me on LinkedIn"
              icon={LinkedInIcon}
            />
            <SocialLink
              href="tel:9871971607"
              aria-label="Contact me"
              icon={PhoneIcon}
            />
            <SocialLink
              href="mailto:prakhar.baveja@gmail.com"
              aria-label="Email me"
              icon={EmailIcon}
            />
          </div>
        </div>
      </Band>
      {/* <Photos /> */}
      <ArticleStatsProvider slugs={shown.map((article) => article.slug)}>
        {pinned && <PinnedArticle article={pinned} />}
        <div className="grid grid-cols-1 lg:grid-cols-[1.55fr_1fr]">
          <WritingList articles={latest} total={allArticles.length} />
          <Resume />
          {/* <Newsletter /> */}
        </div>
      </ArticleStatsProvider>
    </>
  )
}
