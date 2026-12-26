import Image from 'next/image'
import Link from 'next/link'

import { RuledGrid, RuledGridCell } from '@/components/Frame'
import { SimpleLayout } from '@/components/SimpleLayout'
import logoHubhopper from '@/images/logos/hubhopper.png'
import logoTalentBrew from '@/images/logos/talentbrew.png'
import logoAsyncBoilerplate from '@/images/logos/async-favicon32.png'
import logoEnhans from '@/images/logos/enhans.jpg'
import logoRocket from '@/images/logos/rocket.svg'
import logoEnvelopeOpen from '@/images/logos/envelope-open.svg'
import logoArrowsRound from '@/images/logos/arrows-round.svg'

const projects = [
  {
  	name: 'TalentBrew',
  	description: 'TalentBrew is an applicant tracking system designed to streamline the hiring process and help companies find top talent quickly and efficiently. It is intended to make hiring as simple and enjoyable as brewing the perfect cup of coffee or tea.',
  	image: '/images/hh-studio.png',
  	logo: logoTalentBrew,
  	link: { href: 'https://talentbrew.in', label: 'talentbrew.in' },
  	technologyTags: ['Laravel','ReactJS','MySQL']
  },
  {
  	name: 'Hubhopper Studio',
  	description: 'A podcast hosting platform catered for the Indian creators, handling creation, RSS generation, distribution and analytics all under one roof.',
  	image: '/images/hh-studio.png',
  	logo: logoHubhopper,
  	link: { href: 'https://studio.hubhopper.com', label: 'studio.hubhopper.com' },
  	technologyTags: ['Laravel','ReactJS','MySQL']
  },
  {
  	name: 'Hubhopper Editor',
  	description: 'Feature rich browser based audio editor where you can import, record, trim, split, fade in/out and a lot more. Inspired by the demand for easy audio manipulation.',
  	image: '/images/hh-audio-editor.png',
  	logo: logoHubhopper,
  	link: { href: 'https://studio.hubhopper.com/editor', label: 'web:editor' },
  	technologyTags: ['JavaScript']
  },
  {
  	name: 'Boilerplate MERN stack app for SAAS products.',
  	description: 'Contributed to the open source project used for SAAS platforms having the need for ACL permissions with teams/users. Using the MERN stack with NextJS.',
  	link: { href: 'https://saas-app.async-await.com/login', label: 'saas-app.async-await.com' },
  	logo: logoAsyncBoilerplate,
  	image: 'https://user-images.githubusercontent.com/26158226/61417515-2891dd00-a8ac-11e9-9c08-0d1adef43c5b.png',
  	technologyTags: ['NodeJS','MongoDB','ReactJS']
  },
  {
  	name: 'Enhans',
  	description: 'Made the portfolio website for the Enhans project that is a collaboration between 8 students from Srishti School of Art, Design and Technology and NIMHANS, dealing with doctor patient communication',
  	image: '/images/enhans-cover.png',
  	logo: logoEnhans,
  	link: { href: 'https://enhans.co.in/', label: 'enhans.co.in' },
  	technologyTags: ['ReactJS','NextJS']
  },
  {
  	name: 'HTML5 Asteroid Game',
  	description: 'Recreating the retro Asteroid game in HTML5 and JS. Initially developed by Atari.',
  	link: { href: 'https://pbaveja.github.io/HTML5-Asteroid-Game/', label: 'github.io' },
  	image: '/images/asteroids.png',
  	logo: logoRocket,
  	technologyTags: ['JavaScript']	
  },
  {
  	name: 'Node Gmail',
  	description: 'NodeJS script for all things email. Drafting, sending, listing. Integrated with the googleapis. And mail templating with nodemailer',
  	link: { href: 'https://github.com/pbaveja/node-gmail', label: 'github.io' },
   logo: logoEnvelopeOpen,
   technologyTags: ['NodeJS']
  },
  {
  	name: 'XML Parser and Podcast Episode Downloader',
  	description: 'NodeJS script for parsing an RSS into JSON and downloading all its episodes into a folder. Displays progress and uses promises to avoid concurrent HTTP connection errors.',
  	link: { href: 'https://github.com/pbaveja/node-rss-parse-download', label: 'github.io' },
  	logo: logoArrowsRound,
   technologyTags: ['NodeJS']
  },
];

export const metadata = {
  title: 'Projects',
  description: 'The completed projects, works in progress, those unfortunately sidelined, and all other projects I’ve worked on.',
}

export default function Projects() {
  return (
    <SimpleLayout
      title="The completed projects, works in progress, those unfortunately sidelined, and all other projects I’ve worked on."
      intro="I’ve worked on tons of little projects over the years but these are the ones that are somewhat worth showcasing. Some of them are open source, so if you see something that piques your interest, check out the code and let me know what you think."
      flush
    >
      <RuledGrid>
        {projects.map((project) => (
          <RuledGridCell key={project.name} className="flex">
            <Link
              href={project.link.href}
              className="group flex w-full flex-col px-5 py-8 sm:px-8"
            >
              <div className="flex h-11 w-11 items-center justify-center border border-rule bg-white">
                <Image src={project.logo} alt="" className="h-7 w-7" unoptimized />
              </div>
              <h2 className="mt-5 font-serif text-[1.1875rem] leading-snug tracking-[-0.01em] text-heading">
                <span className="title-link">{project.name}</span>
              </h2>
              <p className="mb-5 mt-1.5 font-serif text-[0.9375rem] leading-6 text-muted">
                {project.description}
              </p>
              <p className="mt-auto text-2xs text-muted transition-colors group-hover:text-accent">
                {project.link.label} <span aria-hidden="true">↗</span>
              </p>
            </Link>
          </RuledGridCell>
        ))}
      </RuledGrid>
    </SimpleLayout>
  )
}
