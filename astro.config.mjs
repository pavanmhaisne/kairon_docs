// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	// Old section URL, before Monitor was split from Test and train.
	redirects: {
		'/test-train-monitor/action-logs': '/monitor/action-logs/',
		'/test-train-monitor/analytics-pipeline-callback-and-schedule': '/monitor/analytics-pipeline-callback-and-schedule/',
		'/test-train-monitor/analytics-pipeline-email-action': '/monitor/analytics-pipeline-email-action/',
		'/test-train-monitor/bot-analytics': '/monitor/bot-analytics/',
		'/test-train-monitor/bot-analytics-details': '/monitor/bot-analytics-details/',
		'/test-train-monitor/build-a-bot-you-can-train': '/test-and-train/build-a-bot-you-can-train/',
		'/test-train-monitor/build-a-feature-to-delete': '/test-and-train/build-a-feature-to-delete/',
		'/test-train-monitor/chat-history': '/monitor/chat-history/',
		'/test-train-monitor/delete-a-feature': '/test-and-train/delete-a-feature/',
		'/test-train-monitor/download-logs': '/monitor/download-logs/',
		'/test-train-monitor/rate-bot-replies': '/test-and-train/rate-bot-replies/',
		'/test-train-monitor/retrain-and-confirm': '/test-and-train/retrain-and-confirm/',
		'/test-train-monitor/run-a-training': '/test-and-train/run-a-training/',
		'/test-train-monitor/test-in-the-chat-window': '/test-and-train/test-in-the-chat-window/',
		'/test-train-monitor/train-and-test-before-delete': '/test-and-train/train-and-test-before-delete/',
		'/test-train-monitor/train-and-test-your-bot': '/test-and-train/train-and-test-your-bot/',
	},
	vite: { server: { allowedHosts: ['.trycloudflare.com'] } },
	integrations: [
		starlight({
			title: 'kAIron Docs',
			description: 'Learn kAIron and build your first chatbot.',
			favicon: '/favicon.svg',
			head: [{ tag: 'script', content: "document.documentElement.classList.add('kn-js')" }],
			tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
			components: {
				Header: './src/components/Header.astro',
				SiteTitle: './src/components/SiteTitle.astro',
				Sidebar: './src/components/Sidebar.astro',
				PageTitle: './src/components/PageTitle.astro',
				ThemeSelect: './src/components/ThemeSelect.astro',
				Footer: './src/components/Footer.astro',
			},
			customCss: [
				'@fontsource-variable/inter/index.css',
				'@fontsource-variable/bricolage-grotesque/index.css',
				'@fontsource/jetbrains-mono/400.css',
				'./src/styles/theme.css',
			],
			sidebar: [
				{ label: 'Getting started', items: [{ autogenerate: { directory: 'getting-started' } }] },
				{ label: 'Conversation design', items: [{ autogenerate: { directory: 'conversation-design' } }] },
				{ label: 'Actions', items: [
					{ label: 'Call a service', items: ['actions/api-action', 'actions/email-action', 'actions/email-action-connect', 'actions/create-a-razorpay-action', 'actions/connect-and-test-razorpay-action', 'actions/google-action', 'actions/store-page-action'] },
					{ label: 'Run code and callbacks', items: ['actions/pyscript-action', 'actions/pyscript-action-connect-and-test', 'actions/create-a-callback', 'actions/create-a-callback-action', 'actions/connect-and-test-callback-action', 'actions/schedule-action', 'actions/parallel-action'] },
					{ label: 'AI and agents', items: ['actions/add-a-prompt-action', 'actions/prompt-action-contexts-and-options', 'actions/simple-agent-action', 'actions/database-action', 'actions/two-stage-fallback-action'] },
					{ label: 'Slots, voice and live chat', items: ['actions/reset-slot-action', 'actions/voice-action', 'actions/live-agent-action'] },
				] },
				{ label: 'Knowledge and AI', items: [{ autogenerate: { directory: 'knowledge-and-ai' } }] },
				{ label: 'Test and train', items: [{ autogenerate: { directory: 'test-and-train' } }] },
				{ label: 'Monitor', items: [{ autogenerate: { directory: 'monitor' } }] },
				{ label: 'Channels and deployment', items: [{ autogenerate: { directory: 'channels-and-deployment' } }] },
				{ label: 'Troubleshooting', items: [{ autogenerate: { directory: 'troubleshooting' } }] },
			],
		}),
	],
});
