# 9. References, components and the checklist

Session 1, 2026-12-21. We borrow techniques and structure, never layouts, artwork or copy. Everything here is restyled to the tokens in `06`.

## References

| Source | What it does well | Decision |
|---|---|---|
| [52 Design Principles](https://rpdc.xiaohongshu.com/52-design-principles) | One dotted black-and-white object per idea, and two views of the same list: one at a time, or all at once | **Use the technique.** Our hero globe is already made of dots. See `10` |
| [Taste Skill 2.6](https://github.com/Leonxlnx/taste-skill) (MIT) | Rules for evidence, layout and plain copy | **Use its rules** through the checklist below. Installing it adds a hook that runs a script at the end of agent turns, so the repository owner decides on that |
| [21st.dev](https://21st.dev) | Search over components and real sites | **Use for structure.** Picks below |
| [Paper Shaders](https://shaders.paper.design) | React shaders without dependencies: image dithering, halftone dots, dot grid | Only if an illustration has to move. Still images come first |
| [Checklist Design](https://www.checklist.design) | Checklists for team, contact, FAQ and 404 pages | Use in review |
| [UI Skills](https://www.ui-skills.com) | Agent skills; `improve-ui` and `improve-animations` audit without editing | Optional, before release |
| [Transitions.dev](https://transitions.dev) | Transition recipes and a local motion check | Optional, before release |
| [ASCII Magic](https://www.ascii-magic.com) | Turns images into dots in the browser | Fallback if `assets/dots.py` cannot be run |
| [Lucide](https://lucide.dev) | Icons, already installed | Keep. No second icon set |

Looked at and left out: [Rune Icons](https://www.runeicons.com) (we have Lucide); [Bencho](https://bencho.dev), [awesmos](https://awesmos.com), [Originkit](https://www.originkit.dev) and [UI Stacks](https://uistacks.dev) (effects, dashboards and AI chat, partly paid; they pull towards the look we want to avoid); [recent.design](https://recent.design) (browsing only); inspicado.com (offline, error 503); Monid (a video model API; we have real event footage).

Not opened: hover.dev, orbui.dev, evilcharts.com, boardui.com, backgrounds.supply, deck.gallery, mobbin.com, spottedinprod.com, iconsax.io, libraries.dev, playgrnd.tools, shots.so, cosmos.so. Open one only when a task needs it.

## Component map

Chosen from 21st.dev searches by looking at the previews. The code was not fetched. Take the structure and behaviour, then rebuild with our own parts: square edges, solid colours, no glow, no pills.

| We need (`06`, `05`) | Look at | Take | Leave |
|---|---|---|---|
| Programmes menu | [Monochrome Mega Navbar](https://21st.dev/@abushaidislam7/components/monochrome-mega-navbar) (49374) | Full-width panel, plain text columns, one picture slot with a dot pattern | Three columns of links; we have six links |
| Programmes menu, alternative | [Rich Navigation Menu](https://21st.dev/@shadcnui-blocks/components/navigation-menu-06) (18191) | One line of explanation under each link | Icon per item |
| Project list with details on demand | [Row Expand](https://21st.dev/@f0rextasy/components/row-expand) (43794) | Rows that open in place | Rounded outer box |
| Events archive | [Activity Timeline](https://21st.dev/@olewandowski1/components/timeline-3) (28340) | Date groups as dividers inside one column | Avatars, relative times |
| Recent work on the home page | [Linear, changelog](https://21st.dev/community/sites?site=linear.app&section=09-section) | Short dated entries with one link to the full list | Four equal columns; use one large entry and two small |
| Partner evidence | [Statsig, customer stories](https://21st.dev/community/sites?site=statsig.com&section=07-section) | Result, one sentence and picture side by side | Oversized percentages, tabs that hide the others |
| Quotes | [Photoroom, testimonials](https://21st.dev/community/sites?site=www.photoroom.com&section=06-section) | Quote next to a photo of the actual project | Carousel; show quotes in the page |
| Footer site map | [GitHub, footer](https://21st.dev/community/sites?site=github.com&section=07-section) | Newsletter first, then even link columns | Its colours; ours stays violet |
| Moving dots, if needed | [Image Dithering](https://21st.dev/@paper-design/components/image-dithering) (17738), [Halftone Dots](https://21st.dev/@paper-design/components/halftone-dots) (17740) | The effect | Full-page backgrounds |

## Principles that change decisions here

- **Signal-to-noise:** a section adds a fact or it goes.
- **Inverted pyramid:** the result first, the background after.
- **Progressive disclosure:** one line per entry, details when opened.
- **Hick's law:** fewer header items.
- **Picture superiority:** a real photo beside each kind of work.
- **Consistency:** department pages and the main site share one style.

## Checklist: does this page look generated?

Fix the page if any answer is yes.

- [ ] Three equal cards, each with an icon, a title and a sentence?
- [ ] A row of large numbers over one-word labels?
- [ ] Glow, blurred colour blobs, glass panels or gradient text?
- [ ] A small uppercase label above every heading (D16)?
- [ ] 01 / 02 / 03 where the order means nothing?
- [ ] Headings made of two short fragments, one after another down the page?
- [ ] Words such as innovative, transformative, cutting-edge, empower, unlock or ecosystem, where a fact should be?
- [ ] The same entrance animation on every section?
- [ ] Every section the same height, width and rhythm?
- [ ] A claim without a source, or a generated picture that could pass for a real event or person?

The live site fails several of these today: the Membership icon cards, the row of statistics, the Trading Challenge glow and the hero line about "the transformative power of blockchain".
