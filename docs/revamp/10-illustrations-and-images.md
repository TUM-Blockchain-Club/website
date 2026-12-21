# 10. Illustrations and images

Session 1, 2026-12-21. Two kinds of picture, never mixed up:

1. **Photos show what happened.** Real club photos only.
2. **Dot illustrations stand for an idea.** Objects made of white dots, matching the hero globe.

## Dot illustrations

![Three test objects drawn in white dots on the site's near-black background](assets/dot-study.png)

The picture above was made for this plan to test the idea; the objects are placeholders. The globe hangs over the home page as a field of dots, and these look like part of the same world. tum.ai has nothing similar.

**Where:** one per department page, one in the Programmes menu, one each on the 404 page and on empty lists, and link-preview images. **Not:** behind text, as page backgrounds, in the home hero, or in place of a photo.

### How to make one

1. Generate a plain object in Midjourney with a prompt below. No dots yet.
2. Run `python docs/revamp/assets/dots.py object.png object.webp` (needs numpy and Pillow in a virtual environment).
3. Compare it with the others side by side. Change `--gain` if it looks lighter or darker than the set. Leave `--grid` alone, so every dot is the same size.

Midjourney does not draw the dots, because each image would come out with a different dot size and they would not match. The script gives them all one grid.

**What works:** solid objects with clear light and dark faces, filling most of the frame. **What fails:** thin lines, small details, flat artwork, and backgrounds that are not black. A test on the existing Trading Challenge artwork came out as scattered specks.

### Midjourney V9 prompts

V9 has been the default since 9 December 2026 ([documentation](https://docs.midjourney.com/hc/en-us/articles/32199405667853-Version)). Start with the first prompt, pick the best result, then add that image to the others as a style reference (`--sref` with its URL), so the set shares light and angle.

Replace `OBJECT` in this base prompt:

```text
OBJECT, a single matte plaster model, chunky simplified geometry, no small details, seen from slightly above at a three-quarter angle, centred and filling two thirds of the frame, one hard key light from the upper left, clearly separated bright top faces, mid-grey left faces and dark right faces, pure black background, no floor, no cast shadow, greyscale studio render --ar 1:1 --v 9 --raw --s 50 --no text, letters, logo, coin, people, colour, texture
```

| For | OBJECT |
|---|---|
| External Relations | a stone arch bridge with its keystone floating just above the gap |
| Industry | a heavy cube clamped in a workshop bench vise |
| IT & Development | a stack of three thick rack units, the middle one pulled halfway out |
| Legal & Finance | a hand-operated embossing seal press |
| Marketing | a screen-printing frame tilted open over a thick block |
| Research | a sealed envelope standing inside a hollow open-sided cube |
| Web3 Talents | three simple stools facing each other around a low round table |
| Programmes menu | six blocks of different heights standing close together |
| 404 page | a stack of cubes with one cube lying beside it |

Research shows its current topic, transactions that stay private until they are included in a block. Web3 Talents shows its format, teams of three teaching each other. Each department can replace its object. Avoid coins, chains, padlocks and glowing networks: every blockchain site has them.

If thin parts disappear in the dots, add `--thinking` or ask for thicker shapes.

### Link previews

Shared links have no designed preview image today. Build one template in code (Next.js can generate it): canvas background, the page title in Manrope, the page's dot object on the right. No Midjourney needed.

## Photos

Never generate or alter a picture so that it could pass for a real event, venue, member or partner. Cropping and light correction are fine.

What we have: 17 photo wall images, 4 home images, 2 event images, the team banner and the group photo. Most show groups posing. The new pages need people working.

| Shot | For |
|---|---|
| Two or three members at a laptop or whiteboard, not looking at the camera | Industry, IT & Development |
| A project team presenting to a partner | `/industry`, `/partners` |
| A full lecture room from the back | Web3 Talents, `/events` |
| The hackathon at night; hands and screens | `/hackathon` |
| A speaker on stage with the audience in view | `/conference` |
| One quiet, evenly lit portrait per quoted member | Quotes |
| Setting up and clearing away an event | `/membership`, `/about` |

Ask first: everyone recognisable must agree to appear on the website, and partner rooms or screens need the partner's agreement. Remove location data before committing, as `docs/site-content.md` describes.

## Video

Use the real aftermovie and hackathon footage. A silent loop of 6 to 10 seconds on `/conference` and `/hackathon` is enough: it has a still first frame, a pause button, and does not play with reduced motion. Edit it from real clips. AI video tools such as Higgsfield are not needed for the first release; the one good use would be slowly turning a dot object, made as a 3D model and passed through the script frame by frame.
