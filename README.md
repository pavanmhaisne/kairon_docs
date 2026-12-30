# kAIron Docs

Documentation site for the kAIron chatbot platform. Built with Astro and Starlight.

## Run it

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
npm run preview    # serve dist/
```

## Where things are

| What | Where |
| --- | --- |
| Articles | `src/content/docs/<category>/<article>.mdx` |
| Screenshots | `src/assets/screens/<guide>/` (PNG, converted to WebP on build) |
| Videos | `public/media/videos/<id>.mp4` |
| Video list (Videos page and `<Video>`) | `src/data/videos.ts` |
| Categories, first-bot path, home examples | `src/data/site.ts` |
| Design tokens and all styles | `src/styles/theme.css` |
| Custom components | `src/components/` |
| What still needs checking | `CONTENT_REVIEW.md` |

Categories are the folders under `src/content/docs/`. The sidebar builds itself from those folders (see `astro.config.mjs`). Order inside a category comes from `sidebar.order`.

## Add an article

1. Create `src/content/docs/<category>/<slug>.mdx`. Use an existing article as the model, for example `actions/api-action.mdx`.
2. Add frontmatter:

   ```yaml
   ---
   title: Add an API action
   description: One plain sentence.
   lastUpdated: 2026-12-29
   sidebar:
     order: 3
   related:
     - getting-started/add-an-intent
   ---
   ```

   Use `prev:` and `next:` (each with `link` and `label`) only when the reading order differs from the sidebar order.
3. Copy screenshots to `src/assets/screens/<slug>/` and import them at the top of the file.
4. Write the page with these parts: what it is, when to use it, numbered steps, example, common errors, what to do next.

```mdx
import Steps from '../../../components/Steps.astro';
import Shot from '../../../components/Shot.astro';
import form from '../../../assets/screens/my-guide/form.png';

<Steps>

1. **Open the form.**

   <Shot src={form} alt="What the screen shows, naming the labels." caption="Select Add New (1)." markers={[{ n: 1, x: 30, y: 50 }]} />

</Steps>
```

   Marker `n` is the step number. `x` and `y` are percentages of the image. Every image needs alt text.
5. Optional video: add an entry in `src/data/videos.ts` (id, article, category, title, length, description, poster), put the file at `public/media/videos/<id>.mp4`, and write `<Video id="<id>" />` in the article.
6. Other components: callouts are `:::note`, `:::tip`, `:::caution`. `FlowDemo` shows a message flowing through a bot; use it only with a verified question and reply.
7. Run `npm run build`, then `node scripts/links.mjs dist` to check links, media and alt text.

## Rules for content

- Brand spelling in text is `kAIron`. File names, folders and URLs stay lowercase.
- Never invent screens, fields or steps. Write `TODO: verify` and add it to `CONTENT_REVIEW.md`.
- Blur emails, tokens, phone numbers and customer data in screenshots before adding them.
- Simple English: short sentences, active voice.

## Checks (need `npm run build` and `npm run preview -- --port 4330` first)

```bash
node scripts/links.mjs dist          # broken links, missing alt text
node scripts/sweep.mjs               # every page at 360, 768, 1440 px, light and dark
node scripts/behaviour.mjs <outdir>  # search, zoom, drawer, 404, progress
node scripts/anim-check.mjs <outdir> # motion and reduced-motion checks
node scripts/shoot.mjs dist out.png /path/ 1440 dark   # one screenshot
```
