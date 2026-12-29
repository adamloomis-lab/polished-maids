# Polished Maids: design notes

## Brief
- **Subject:** Jess's cleaning company in Seville, Ohio. Started 2018 with medical offices, now mostly homes.
- **Visitors:** busy homeowners on a phone, people moving, Airbnb hosts, small offices.
- **Job:** get a quote request or a call.

## Three concepts, one pick (originality / fit / feasible / portable, lower portable is better)
- **A. Wash me (slogan + logo): 4 / 5 / 5 / 1. Picked.** The logo is a house of windows. Here you look into a filthy kitchen through that house. Wipe it and the kitchen is spotless.
- B. The checklist (process): a room list ticks itself off. 2 / 4 / 5 / 4. Any cleaner could use it.
- C. Sunday reset (place): one Medina County house across a week of living. 3 / 3 / 2 / 3.

## Concept card
- **Idea:** a house with a filthy kitchen and "wash me" written in the grease on the fridge. Scroll, and a squeegee cleans it in front of you.
- **Metaphor:** the logo's window house, and a squeegee.
- **Anchor:** "We love a mess", the window logo, and an owner who is on every job.
- **Signature:** the hero window. It gets one swipe on its own, then stays put while scrolling cleans the rest. Pointer, finger and a button work too. When the kitchen is done, a button sends the dog running into a filthy living room, then a filthy bathroom: the house stays put, the rooms slide past behind a thick white wall, and each one is cleaned the same way. The extra rooms load only once cleaning is under way.
- **Emotion:** a grin, then relief.
- **Motion verb:** wipe. One pass, left to right, clean edge.
- **Screenshot:** the half-cleaned kitchen, with the dog looking on.

## System
- **Colour (from the logo file):** yellow #FEDD58, slate #607DA4, deep slate #1F3654 (text), glass #EAF1F8, white. Dust #B9AD97 is for grime only.
- **Type:** Gabarito for headings (round geometric caps like the logo). Instrument Sans for reading.
- **Shape:** panes have a 6px corner. Pills only for buttons and choices.
- **Motion:** one clock in `client/src/client/main.ts`. Transforms, opacity and clip-path only. Off under reduced motion.
- **At rest:** the squeegee rocks, bubbles rise, logo sparkles twinkle. Paused off screen.
- **Art:** the logo's own bucket, squeegee, spray bottle and vacuum, redrawn as clean shapes for the logo and the "What we clean" house. The kitchen is modelled in code (`scripts/kitchen/scene.js`) and rendered twice from one model, so dirty and clean line up exactly. Ten more objects from the same world (`scripts/kitchen/props.js`) stand in for each service, the towns, the reviews and the $99 offer. The only photo is Jess's, on her own page (Adam's call, 2026-12-28). No stock (the old videos looked like stock) and no AI pictures.

## House rules
- No dashes in visible copy, no small labels above headings, short sentences.
- Reviews are word for word. The build stops if a quote is not in the review text.
- Towns, hours and claims live in `client/src/data/`.
- Nothing sinks into the suds. Every picture at the top of a page stands clear above them (`--foam` and `--stand` in the CSS) and does not drift on scroll.
- **The house in the hero** stands on its own step on the yellow, with every edge showing. The suds stay below it (`--foam`). Never let them cover its foot.

## The town map ("Are we in your town?")

Three real counties, thirteen real town outlines and the real highways, from public-domain Census TIGER data, built as a small model on a table with Lake Erie as a bubble bath. It arrives filthy. A vacuum leaves Seville and cleans each town along the real roads, then the whole map comes clean.

- Point at a town (or tab to it) and the vacuum goes there next, and the card offers a quote with that town already filled in. On a phone the first tap picks and the second opens the page.
- "Pause the vacuum" stops it. Reduced motion, no script or a missing picture all give a clean, finished map with thirteen working links.
- Adding a town: edit `client/src/data/towns.ts` and the flags in `TownMap.tsx`, then `node scripts/geo.mjs`, `ONLY=map-clean,map-dirty node scripts/kitchen.mjs 420 1.6 assets`, `node scripts/map-art.mjs`.
- Outlines are softened: anything thinner than a few blocks is shaved off. Small landmarks: Wadsworth's match, Medina's gazebo.

## The $99 oven
The stove in the $99 section opens. As you reach it the door cracks once, to show that it can. Click the stove or its button and the door drops, the inside is lit and spotless, white glints twinkle, and it goes "ding!".
- The bell is made in the browser and rings only after a visitor opens the door. Never on load, on scroll or on the crack.
- Reduced motion opens it at once with still glints. No script or a missing sheet leaves the shut stove and no button.
- To redo the art: `scripts/kitchen/stove.js`, then `ONLY=stove-0,...,stove-11 node scripts/kitchen.mjs 300 1.6 assets`, then `node scripts/stove-art.mjs`.

## The dog on the reviews page
Point at him and he barks: twice, with "Woof!" and a few soap bubbles, then he sits there panting and wagging until you leave. Click, tap or press Enter and he barks out loud.
- The bark is made in the browser and is only heard after a click, tap or key press. Never on hover, on load or on scroll.
- On a touch screen he gives one silent bark when the page has loaded, so people know he does something.
- Reduced motion shows one still bark. No script or a missing sheet leaves him sitting, with no button.
- To redo the art: the poses are `bark()` in `scripts/kitchen/props.js`, then `ONLY=dog-1,...,dog-19 node scripts/kitchen.mjs 420 1.3 assets`, then `node scripts/dog-art.mjs`.

## Stack
Vite and React at build time only. Every page ships as plain HTML with one small script.
`npm run dev`, `npm run build`, `npm run preview`. The living room, the bathroom and the running dog are in `scripts/kitchen/rooms.js`. After changing a room or the objects: `node scripts/kitchen.mjs 420 2`, then `npm run art`.
