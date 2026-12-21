import { COMMUNITY_STATS } from '@/content/site'
import { ApplicationStatus } from './ApplicationStatus'
import { CalendarHeart, Users, Trophy, Lightbulb, Code, BookText } from 'lucide-react'
import { Fragment, HTMLAttributes, ReactNode } from 'react'

type CardProps = HTMLAttributes<HTMLDivElement> & {
  className?: string
  children: ReactNode
}

const Card = ({ className = '', children, ...props }: CardProps) => (
  <div className={`rounded-2xl overflow-hidden border border-white/10 bg-white/5 ${className}`} {...props}>
    {children}
  </div>
)

type CardContentProps = HTMLAttributes<HTMLDivElement> & {
  className?: string
  children: ReactNode
}

const CardContent = ({ className = '', children, ...props }: CardContentProps) => (
  <div className={`p-6 ${className}`} {...props}>
    {children}
  </div>
)

const stats = COMMUNITY_STATS

const awaits = [
  {
    icon: Trophy,
    label: 'Hackathons',
    desc: 'Winning teams, intense sprints, \n international hackathon trips and our \n own TUM Blockchain Hackathon',
  },
  {
    icon: Users,
    label: 'Events & Conferences',
    desc: 'TUM Blockchain Conference \n with 1,000+ attendees and \n 150+ speakers',
  },
  {
    icon: Lightbulb,
    label: 'Industry Projects',
    desc: 'Real-world blockchain projects \n with partners like Bitvavo, \n Boerse Stuttgart Digital & StableLab',
  },
  { icon: BookText, label: 'Research Group', desc: 'Explore tech shaping the \n next decade of blockchain' },
  {
    icon: CalendarHeart,
    label: 'Internal Lectures & Workshops',
    desc: 'Internal lectures, deep dives \n and hands-on workshops',
  },
  {
    icon: Code,
    label: 'Web3 Dev Projects',
    desc: 'Trading Challenge platform, member NFT, \n DAO delegations and more',
  },
]

const criteria = [
  'You are enrolled at a university or in an apprenticeship',
  'You burn for blockchain ⚡️',
  'You commit to being an active community member',
  'You join one of our departments for ≥ 2 semesters',
]

export function MembershipInfo() {
  return (
    <div className="w-full text-white overflow-x-hidden font-sans">
      {/* Star overlay */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.08),rgba(255,255,255,0)_70%)]"></div>

      <header className="lg:pb-28 relative z-10 flex flex-col items-center justify-center px-4 pt-24 pb-12 text-center">
        <p className="text-accent text-center uppercase font-heading font-bold tracking-widest pb-4">
          Shape the future of Web3
        </p>

        <h1 className="text-3xl lg:text-5xl font-heading font-bold bg-clip-text text-foreground">
          Participate Directly
        </h1>
      </header>

      {/* Community statistics */}
      <section className="relative z-10 px-4 md:px-12 lg:px-24 pb-20">
        <h2 className="pb-4 text-2xl lg:text-4xl font-heading font-bold mb-2 text-foreground drop-shadow-sm">
          Community Statistics
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map(({ value, label }) => (
            <Card
              key={label}
              className="bg-[#1d1b36]/70 shadow-lg h-[160px] flex items-center justify-center text-center"
            >
              <CardContent className="p-6 items-center space-y-2 flex flex-col justify-center">
                <p className="text-4xl font-bold text-foreground font-heading">{value}</p>
                <p className="text-sm text-white font-body">{label}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* What awaits you */}
      <section className="relative z-10 px-4 md:px-12 lg:px-24 pb-20">
        <h2 className="text-2xl lg:text-4xl font-heading font-bold mb-8 text-foreground drop-shadow-sm">
          What awaits you
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {awaits.map(({ icon: Icon, label, desc }) => (
            <Card key={label} className="bg-[#1d1b36]/80 h-[240px] flex items-center relative">
              <CardContent className="p-6 items-start">
                <Icon size={32} className="text-foreground absolute top-6" />
                <h3 className="text-lg font-semibold text-white font-heading absolute top-1/4 mt-4">{label}</h3>
                <p className="text-sm text-white leading-relaxed font-body absolute top-1/2 mt-4">
                  {desc.split('\n').map((line, idx, array) => (
                    <Fragment key={idx}>
                      {line.trim()}
                      {idx < array.length - 1 && <br />}
                    </Fragment>
                  ))}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Admission criteria */}
      <section className="relative z-10 px-4 md:px-12 lg:px-24 pb-20">
        <h2 className="text-2xl lg:text-4xl font-heading font-bold mb-8 text-foreground drop-shadow-sm">
          Admission criteria
        </h2>
        <ul className="space-y-4 list-disc list-inside text-white max-w-3xl font-body">
          {criteria.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </section>

      {/* CTAs */}
      <section className="relative z-10 flex flex-col items-center justify-center pb-24 px-4 text-center space-y-8">
        <p className="max-w-xl text-lg md:text-xl text-white font-body">
          Does this excite you? Are you ready to commit to an ambitious blockchain community?
        </p>
        <div className="flex flex-col items-center gap-3">
          <ApplicationStatus />
        </div>
      </section>
    </div>
  )
}
