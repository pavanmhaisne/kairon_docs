# Content review

Notes for the owner. Not published (this file is outside `src/content`).

## Added or rewritten
| Article | Source | Still to check |
|---|---|---|
| getting-started/create-your-first-bot | Old guide `api-action`, step "Log in and create a bot": screenshots `01b/01c/01d/01f/01g`, recorded on app.kairon.com | Example name `my_first_bot` is not from a recording (recordings used `test_*`). Tip about lowercase and underscores is a naming suggestion, not a verified rule. Bot name rules and bot limits: TODO verify. "Few default stories" from screenshot `01g` (3 cards). Login screenshot is cropped to the left half to remove third-party names (Discord widget) and logos. |
| getting-started/add-an-intent | Old guide `api-action`, step "Create an intent with a training phrase": `02a/04b/04c` | "Number next to an intent = training phrase count" is read from screenshots (0 then 1). Tip "one phrase may not be enough" comes from `PROGRESS.md` (one phrase per intent was not reliably recognised in chat) and the 12-phrase `train-bot` guide. What plain Enter does: TODO verify. |
| actions/api-action | Old guide `api-action` (steps, fields, tips), screenshot `03c`, video `api-action.mp4` | Steps 1-2 have no own screenshots yet. Video starts on the login page, which shows third-party names in the right panel: trim or blur before publishing. Story and training steps are not in this article yet (link is TODO). |

## Pending (held back, no pages, no links)
- file-upload-chat
- broadcast-notification
- broadcast-collection
- broadcast-media

To build at the end with new screenshots.

## Gaps seen in screenshots, no article yet
Workflows tab and Multiflow story type, Forms tab, Slot Mappings, Entity extractors (Lookup), Knowledge Vault, Custom Collection, Reset Slot / Store Page / Google / Jira actions, Configure Telemetry, Configure Nudge, Integrations, Store Configurator, Agents, Key Vault, Custom Analytics, Server Configurations, Customer Support, Profile, Settings.

## Screenshot flags
- Login page, all old guides: Discord widget member names and customer logos (cropped out in the migrated login shot).
- Login page: password dot count visible.
- Not yet swept: all other screenshots (full sweep happens in step 4).

## Animated flow demo (home page, add-an-intent)
- Examples "what are your opening hours" and "where are you located" come from the Chat History screenshot of the test bot (intent and action columns, replies "We are open from 9 am to 6 pm" and "We are at 12 Main Street"). These replies are test-bot data, not product text. Replace with your own examples if you prefer.
- Example "verify the api action operation" comes from the API action recording (intent `api_action`, action `check_api_action`, reply `1`).
- The labels Intent, Action and API action match the UI column names and action names in those screenshots.
- Do not copy wording from the sample HTML you sent (Live agent, Slot switch, Database action, Schedule action): not verified for kAIron.

## Round 3: screenshots, videos, palette, motion

New articles (source: old `api-action` guide data and its recorded screenshots/video; steps and values copied, not invented):
- `conversation-design/connect-intent-to-action` (6 screenshots). Check: story name `api_action_story` and the "Synced" label come from screenshots; the `connected` frame was not reviewed.
- `test-train-monitor/train-and-test-your-bot` (5 screenshots). Check: "about 2 minutes 30 seconds" comes from one recording; the "5 minutes" estimate is from the page text. TODO: link monitoring articles when migrated.
- `actions/api-action` now has 5 screenshots. `getting-started/add-an-intent`: TODO verify what plain Enter does (guide says Shift+Enter saves).

Videos: 6 clips cut from the old `api-action.mp4` (re-encoded, no audio): ids in `src/data/videos.ts`. Held-back guides have no videos listed.

Screenshots still unswept for personal data (login pages already cropped). Blur check needed on: training-history (user column), chat-window.
Palette: red/orange from the app header logo, sampled `#e35139`. Dark theme is neutral near-black.

## Round 4: Step 4 migration (21 guides -> 49 articles)

Method: each old guide (`src/guides/<slug>.js`) was rewritten into one or more 3-5 minute articles by a writer agent. Login/create-bot repeats were removed and replaced by a link to "Create your first bot". Every article was built, link-checked (0 broken links, 0 images without alt) but NOT tested in the live app.
Each main guide's own full recording (`public/media/videos/<old-slug>.mp4`) is embedded on the first article of its series. Part 2+ articles have no video.

Articles by folder: conversation-design (stories 5, forms 4), actions (email 2, pyscript 2, razorpay 2, callback 3, prompt 2), knowledge-and-ai (collection, training data), test-train-monitor (train 2, chat test, feedback, lifecycle 4, chat history, action logs, download logs, analytics 2, analytics pipeline 2), channels-and-deployment (widget, token, members), troubleshooting (1).

### Open "TODO: verify" items (visible in the page text; fix then delete the TODO)
- Conversation design: which toolbar icons open Add Button / Add Link / Add Image; Slot Creator field; save-icon behaviour after link/image dialogs; whether Save is disabled when fields are empty; how an image reply looks in chat (untested `/images`); the form mapping type ("From" in screenshots vs "From Text" in the guide).
- Actions: which icon opens Manage Callbacks (create-a-callback); meaning of each prompt-action context Source (Static, Slot, Action, Bot Content, Collection, History).
- Knowledge and AI: what "Overwrite files" does for collections.
- Test, train and monitor: where saved feedback is listed (rate-bot-replies); delete icon locations (delete-a-feature); download-logs step 5 (guide says Download then Proceed, screenshot shows only Download); analytics-details: thresholds link, Trend Analysis buttons, Intents Before Dropoff meaning; analytics-pipeline email fields, callback Save button.
- Channels: Revoke > Proceed dialog; what each member role allows.
- Troubleshooting: support route.

### Screenshot flags (blur check)
- Training History "User" column (already blurred in source) appears in train-bot, lifecycle, forms, pyscript, razorpay, callback shots: confirm the blur is enough.
- deploy `03a-widget-dialog` (widget code with token, blurred), integration-token `04a-copy-it` (token, blurred): confirm unreadable.
- manage-members `02a`, `03a`, `03b` (member email, blurred).
- Placeholder credentials shown: email-action `03d` and analytics-pipeline `03b/03c` (sender@example.com, your-password). Razorpay placeholders.
- stories: link and image dialogs `06a`, `07a` show real third-party URLs (restaurant listing, image host): blur.

### Source conflicts found (screenshots win)
- Training time: guides say 3-5 minutes; screenshots show about 2.5 minutes. Articles say "about" and quote the estimate.
- Success messages differ from guide text ("Action added!", "Callback added successfully!").
- Email form labels: screenshots say SMTP URL / SMTP UserId; guide says SMTP host / User ID. Articles follow the screenshots.
- chat-testing guide has an empty step and a duplicate chapter; dropped.
- Add Story: Conversations page shows both an Add New button and an Add Story card.

### Marker positions to spot-check
chat-testing `03a`, bot-feedback `02a` and lifecycle `07a/07b/07c/08a` markers were copied from similar screens, not inspected. Retrain-and-confirm step 1 has two markers numbered 1.
Videos page: lengths read from the files; posters come from each old guide's poster field.
