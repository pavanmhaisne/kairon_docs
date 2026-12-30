// Single source of truth for categories and the "first bot" path.
// Only list articles that exist. A 'release-notes' category is left out until there is a first release note to publish.
export const categories = [
  { id: 'getting-started', label: 'Getting started', blurb: 'Sign up, tour the interface and build your first bot.', icon: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>' },
  { id: 'conversation-design', label: 'Conversation design', blurb: 'Intents, utterances, entities, slots, forms and flows.', icon: '<path d="M4 5h16v11H9l-5 4z"/>' },
  { id: 'actions', label: 'Actions', blurb: 'Call APIs, send email, run scripts and more.', icon: '<path d="M13 3 5 13h6l-1 8 8-10h-6z"/>' },
  { id: 'knowledge-and-ai', label: 'Knowledge and AI', blurb: 'Give your bot data and an LLM to answer from.', icon: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16v4M17 18h4"/>' },
  { id: 'test-and-train', label: 'Test and train', blurb: 'Train your bot, chat with it and test every story.', icon: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/><path d="M7.5 15h9"/>' },
  { id: 'monitor', label: 'Monitor', blurb: 'Read chat history, logs and analytics.', icon: '<path d="M5 20V11M12 20V4M19 20v-6"/>' },
  { id: 'channels-and-deployment', label: 'Channels and deployment', blurb: 'Put your bot on a website and manage access.', icon: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>' },
  { id: 'troubleshooting', label: 'Troubleshooting', blurb: 'Problems and fixes.', icon: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/><path d="m5.6 5.6 3.9 3.9M14.5 14.5l3.9 3.9M18.4 5.6l-3.9 3.9M9.5 14.5l-3.9 3.9"/>' },
] as const;

// The "Build your first bot" path, in order. Slugs are doc ids.
export const firstBotPath = [
  { slug: 'getting-started/create-your-first-bot', label: 'Create your first bot' },
  { slug: 'getting-started/add-an-intent', label: 'Add an intent and training phrases' },
  { slug: 'conversation-design/text-and-button-responses', label: 'Add utterances (the bot\'s replies)' },
  { slug: 'conversation-design/connect-responses-with-rule-stories', label: 'Connect an intent to a reply' },
  { slug: 'conversation-design/train-and-test-responses', label: 'Train your bot and test it' },
] as const;

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Learn', href: '/learn/' },
  { label: 'Topics', href: '/topics/' },
  { label: 'Videos', href: '/videos/' },
] as const;

// Examples for the animated flow demo. Each is a real reply from a recorded test bot:
// "opening hours" and "location" from the Chat History screenshot, "api action" from the API action recording.
export const flowExamples = [
  { ask: 'what are your opening hours', nodes: [{ type: 'Intent', value: 'opening_hours' }, { type: 'Action', value: 'utter_opening_hours' }], reply: 'We are open from 9 am to 6 pm' },
  { ask: 'where are you located', nodes: [{ type: 'Intent', value: 'store_location' }, { type: 'Action', value: 'utter_store_location' }], reply: 'We are at 12 Main Street' },
  { ask: 'verify the api action operation', nodes: [{ type: 'Intent', value: 'api_action' }, { type: 'API action', value: 'check_api_action' }], reply: '1' },
] as const;
