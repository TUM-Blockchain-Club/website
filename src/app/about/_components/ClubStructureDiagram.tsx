import React, { useMemo } from 'react'
import { motion } from 'framer-motion'
import { EXTERNAL_RELATIONS } from '@/content/site'

const NEON = '#672EB3'
const CARD_BG = 'transparent'

// The two card heights
const H_SMALL = 80
const H_MED = 110

// Fixed card positions
const POS = {
  advisors: { x: 460, y: 10, w: 190, h: H_SMALL },
  board: { x: 460, y: 115, w: 190, h: H_SMALL },
  marketing: { x: 170, y: 250, w: 190, h: H_MED },
  education: { x: 460, y: 240, w: 190, h: H_MED },
  legal: { x: 750, y: 250, w: 190, h: H_MED },
  web3: { x: 170, y: 390, w: 190, h: H_MED },
  it: { x: 460, y: 380, w: 190, h: H_MED },
  external: { x: 750, y: 390, w: 190, h: H_MED },
  industry: { x: 460, y: 520, w: 190, h: H_MED },
  network: { x: 170, y: 690, w: 190, h: H_SMALL },
  partners: { x: 750, y: 690, w: 190, h: H_SMALL },
}

const midX = (c: keyof typeof POS) => POS[c].x + POS[c].w / 2
const topY = (c: keyof typeof POS) => POS[c].y
const bottomY = (c: keyof typeof POS) => POS[c].y + POS[c].h

/** Wraps description text to fit the card width. */
function wrapText(text: string, maxWidthPx: number, avgCharPx = 7) {
  const words = text.replace(/\n/g, ' \n ').split(/\s+/)
  const lines = []
  let current = ''
  words.forEach((w) => {
    if (w === '\n') {
      lines.push(current.trim())
      current = ''
      return
    }
    const tentative = current ? `${current} ${w}` : w
    if (tentative.length * avgCharPx > maxWidthPx) {
      lines.push(current.trim())
      current = w
    } else current = tentative
  })
  if (current) lines.push(current.trim())
  return lines
}

interface CardProps {
  id: string
  x: number
  y: number
  w?: number
  h?: number
  label: string
  desc?: string
  onSelect?: (deptName: string) => void
}

const Card = ({ id, x, y, w = 190, h = 90, label, desc, onSelect }: CardProps) => {
  const labelY = y + 26
  const descLines = useMemo(() => (desc ? wrapText(desc, w - 24) : []), [desc, w])
  const descStartY = descLines.length === 3 && h === H_MED ? labelY + 30 : labelY + 18
  const fontsize = descLines.length === 3 && h === H_MED ? 13 : 12

  return (
    <motion.g
      id={id}
      initial={{ scale: 1, filter: `drop-shadow(0 0 4px ${NEON})` }}
      whileHover={{ scale: 1.06, filter: `drop-shadow(0 0 8px ${NEON})` }}
      transition={{ type: 'spring', stiffness: 250, damping: 20 }}
      onClick={() => onSelect?.(id)}
      style={{ cursor: 'pointer' }}
    >
      <rect x={x} y={y} width={w} height={h} rx={10} fill={CARD_BG} stroke={NEON} strokeWidth={2} />
      <text x={x + w / 2} y={labelY} textAnchor="middle" fontSize={16} fontWeight={700} fill="#ffffff">
        {label}
      </text>
      {descLines.map((line, i) => (
        <text
          key={`${id}-d-${i}`}
          x={x + w / 2}
          y={descStartY + i * 14}
          textAnchor="middle"
          fontSize={fontsize}
          fontWeight={400}
          fill="#c0bbd6"
        >
          {line}
        </text>
      ))}
    </motion.g>
  )
}

/** Connector line with bi-directional arrow heads */
const Line = ({
  x1,
  y1,
  x2,
  y2,
  oneWay = false,
}: {
  x1: number
  y1: number
  x2: number
  y2: number
  oneWay?: boolean
}) => (
  <line
    x1={x1}
    y1={y1}
    x2={x2}
    y2={y2}
    stroke={NEON}
    strokeWidth={2}
    markerStart={oneWay ? undefined : 'url(#arrowheadRev)'}
    markerEnd="url(#arrowhead)"
  />
)

/**
 * Club structure diagram with animated cards and connectors.
 * - Cards are animated with framer-motion for hover effects.
 * - Cards are positioned using absolute coordinates for a fixed layout.
 * - Connectors are lines with bi-directional arrow heads, using SVG markers.
 */
export function ClubStructureDiagram({
  className = 'w-full',
  onSelect,
}: {
  className?: string
  onSelect?: (deptName: string) => void
}) {
  return (
    <div className={className}>
      <svg
        viewBox="0 0 1100 800"
        width="100%"
        height="100%"
        role="img"
        aria-label="Club Structure Diagram"
        style={{ maxWidth: '100%', height: 'auto', transform: 'scale(var(--svgScale))', transformOrigin: 'top center' }}
      >
        {/* Arrowhead definitions */}
        <defs>
          {/* Head that points in the same direction as the line (→) */}
          <marker
            id="arrowhead"
            markerWidth="8"
            markerHeight="8"
            refX="4"
            refY="4"
            orient="auto"
            markerUnits="strokeWidth"
          >
            <path d="M0 0 L8 4 L0 8 Z" fill={NEON} />
          </marker>
          {/* Flipped head (←) for the line start so it always points back to the box */}
          <marker
            id="arrowheadRev"
            markerWidth="8"
            markerHeight="8"
            refX="4"
            refY="4"
            orient="auto"
            markerUnits="strokeWidth"
          >
            <path d="M8 0 L0 4 L8 8 Z" fill={NEON} />
          </marker>
        </defs>

        {/* Core‑Team backdrop */}
        <motion.rect
          x={110}
          y={210}
          width={880}
          height={450}
          rx={16}
          fill="transparent"
          stroke={NEON}
          strokeWidth={2}
          initial={{ filter: `drop-shadow(0 0 3px ${NEON})` }}
          animate={{ opacity: 1 }}
        />

        {/* Cards */}
        <Card
          id="advisors"
          {...POS.advisors}
          label="Advisors"
          desc="Experts from industry & academia"
          onSelect={onSelect}
        />
        <Card
          id="board"
          {...POS.board}
          label="Board"
          desc="Taking operational decisions Department Head"
          onSelect={onSelect}
        />
        <Card
          id="Marketing"
          {...POS.marketing}
          label="Marketing"
          desc="Create campaigns, branding & content, manage social media & interact with the community"
          onSelect={onSelect}
        />
        <Card
          id="Research"
          {...POS.education}
          label="Research"
          desc="Research collaborations with universities and companies"
          onSelect={onSelect}
        />
        <Card
          id="Legal & Finance"
          {...POS.legal}
          label="Legal & Finance"
          desc="Manage legal, financial & administrative matters"
          onSelect={onSelect}
        />
        <Card
          id="Web3 Talents"
          {...POS.web3}
          label="Web3 Talents"
          desc="Educate Web3 talents & connect them through community programs"
          onSelect={onSelect}
        />
        <Card
          id="IT & Development"
          {...POS.it}
          label="IT & Dev"
          desc="Host club infrastructure & support the club in development & technical issues"
          onSelect={onSelect}
        />
        <Card
          id={EXTERNAL_RELATIONS}
          {...POS.external}
          label={EXTERNAL_RELATIONS}
          desc="Find, select and collaborate with partners"
          onSelect={onSelect}
        />
        <Card
          id="Industry"
          {...POS.industry}
          label="Industry"
          desc="Organize web3 projects for student teams in cooperation with industry partners"
          onSelect={onSelect}
        />
        <Card id="network" {...POS.network} label="Club Network" desc="Students, Alumni, Members" onSelect={onSelect} />
        <Card
          id="partners"
          {...POS.partners}
          label="Partners"
          desc="VC, Companies, Blockchain Clubs, Universities"
          onSelect={onSelect}
        />

        {/* Connectors */}
        {/* Advisors → Board (single‑headed) */}
        <Line x1={midX('advisors')} y1={bottomY('advisors')} x2={midX('board')} y2={topY('board') - 6} oneWay />

        {/* Web3 Talents vertical */}
        <Line x1={midX('web3')} y1={bottomY('web3') + 6} x2={midX('network')} y2={topY('network') - 6} />

        {/* External vertical */}
        <Line x1={midX('external')} y1={bottomY('external') + 6} x2={midX('partners')} y2={topY('partners') - 6} />

        {/* Industry branches */}
        <Line
          x1={midX('industry') + 10}
          y1={bottomY('industry') + 3}
          x2={midX('partners') - 100}
          y2={topY('partners')}
        />
        <Line x1={midX('industry') - 10} y1={bottomY('industry') + 3} x2={midX('network') + 100} y2={topY('network')} />
      </svg>
    </div>
  )
}
