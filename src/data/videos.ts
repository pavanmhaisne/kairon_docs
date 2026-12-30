
import p_action_logs from '../assets/thumbs/action-logs.png';
import p_analytics_pipeline from '../assets/thumbs/analytics-pipeline.png';
import p_bot_analytics from '../assets/thumbs/bot-analytics.png';
import p_chat_history from '../assets/thumbs/chat-history.png';
import p_logs_download from '../assets/thumbs/logs-download.png';

import p2_analytics_callback_schedule from '../assets/thumbs/analytics-callback-schedule.png';
import p2_analytics_widgets from '../assets/thumbs/analytics-widgets.png';
import t_build_your_first_bot from '../assets/thumbs/build-your-first-bot.png';
import t_create_your_first_bot from '../assets/thumbs/create-your-first-bot.png';
import t_add_an_intent from '../assets/thumbs/add-an-intent.png';
import t_connect_intent_to_action from '../assets/thumbs/connect-intent-to-action.png';
import t_train_and_test from '../assets/thumbs/train-and-test.png';
import t_prompt_action from '../assets/thumbs/prompt-action.png';
import t_api_action from '../assets/thumbs/api-action.png';
import t_callback_action from '../assets/thumbs/callback-action.png';
import t_razorpay_action from '../assets/thumbs/razorpay-action.png';
import t_email_action from '../assets/thumbs/email-action.png';
import t_pyscript_action from '../assets/thumbs/pyscript-action.png';
import t_integration_token from '../assets/thumbs/integration-token.png';
import t_deploy from '../assets/thumbs/deploy.png';
import t_manage_members from '../assets/thumbs/manage-members.png';
import t_stories_and_responses from '../assets/thumbs/stories-and-responses.png';
import t_forms_and_slots from '../assets/thumbs/forms-and-slots.png';
import t_training_data from '../assets/thumbs/training-data.png';
import t_collection_upload from '../assets/thumbs/collection-upload.png';
import t_train_bot from '../assets/thumbs/train-bot.png';
import t_lifecycle from '../assets/thumbs/lifecycle.png';
import t_bot_feedback from '../assets/thumbs/bot-feedback.png';
import t_chat_testing from '../assets/thumbs/chat-testing.png';
import t_reset_slot_action from '../assets/thumbs/reset-slot-action.png';
import t_store_page_action from '../assets/thumbs/store-page-action.png';
import t_google_action from '../assets/thumbs/google-action.png';
import t_two_stage_fallback_action from '../assets/thumbs/two-stage-fallback-action.png';
import t_voice_action from '../assets/thumbs/voice-action.png';
import t_live_agent_action from '../assets/thumbs/live-agent-action.png';
import t_simple_agent_action from '../assets/thumbs/simple-agent-action.png';
import t_database_action from '../assets/thumbs/database-action.png';
import t_schedule_action from '../assets/thumbs/schedule-action.png';
import t_parallel_action from '../assets/thumbs/parallel-action.png';
import t_callback_create from '../assets/thumbs/callback-create.png';
import t_callback_connect from '../assets/thumbs/callback-connect.png';
import t_razorpay_connect from '../assets/thumbs/razorpay-connect.png';
import t_email_connect from '../assets/thumbs/email-connect.png';
import t_prompt_contexts from '../assets/thumbs/prompt-contexts.png';
import t_pyscript_connect from '../assets/thumbs/pyscript-connect.png';
import t_text_and_buttons from '../assets/thumbs/text-and-buttons.png';
import t_link_and_image from '../assets/thumbs/link-and-image.png';
import t_rule_stories from '../assets/thumbs/rule-stories.png';
import t_train_test_responses from '../assets/thumbs/train-test-responses.png';
import t_form_create from '../assets/thumbs/form-create.png';
import t_form_prepare from '../assets/thumbs/form-prepare.png';
import t_form_use from '../assets/thumbs/form-use.png';
import t_delete_feature from '../assets/thumbs/delete-feature.png';
import t_retrain_confirm from '../assets/thumbs/retrain-confirm.png';
import t_run_training from '../assets/thumbs/run-training.png';
import t_train_test_before_delete from '../assets/thumbs/train-test-before-delete.png';
import t_file_upload_chat from '../assets/thumbs/file-upload-chat.png';
import t_broadcast_notification from '../assets/thumbs/broadcast-notification.png';
import t_broadcast_collection from '../assets/thumbs/broadcast-collection.png';
import t_broadcast_media from '../assets/thumbs/broadcast-media.png';

// One entry per video. `article` is the doc id of the guide the video belongs to.
export const videos = [
  { id: 'build-your-first-bot', article: 'getting-started/create-your-first-bot', category: 'getting-started', title: 'Build your first bot, start to finish', length: '1:47',
    description: 'Create a bot, add an intent, add an API action, connect them in a story, train and chat. The whole path in under two minutes.', poster: t_build_your_first_bot },
  { id: 'create-your-first-bot', article: 'getting-started/create-your-first-bot', category: 'getting-started', title: 'Create your first bot', length: '0:13',
    description: 'Select Create Chatbot, name the bot, save it and open it.', poster: t_create_your_first_bot },
  { id: 'add-an-intent', article: 'getting-started/add-an-intent', category: 'getting-started', title: 'Add an intent and a training phrase', length: '0:09',
    description: 'Add the intent api_action and give it one training phrase.', poster: t_add_an_intent },
  { id: 'connect-intent-to-action', article: 'conversation-design/connect-intent-to-action', category: 'conversation-design', title: 'Connect an intent to an action in a story', length: '0:45',
    description: 'Create a rule story, add the intent and the action, and save it.', poster: t_connect_intent_to_action },
  { id: 'train-and-test', article: 'test-and-train/train-and-test-your-bot', category: 'test-and-train', title: 'Train your bot and test it in chat', length: '0:29',
    description: 'Start training, wait for Done, then send a message in the chat window.', poster: t_train_and_test },
  { id: 'prompt-action', article: 'actions/add-a-prompt-action', category: 'actions', title: "Add a prompt action", length: '0:47',
    description: "Create a prompt action that sends the user's question to a large language model and returns its answer.", poster: t_prompt_action },
  { id: 'api-action', article: 'actions/api-action', category: 'actions', title: "Add an API action", length: '2:03',
    description: "An API action calls a web address during a chat and sends a value from the JSON response back to the user.", poster: t_api_action },
  { id: 'callback-action', article: 'actions/create-a-callback', category: 'actions', title: "Create a callback script", length: '1:56',
    description: "A callback is a script that a callback action runs. Create the script first, then use it in an action.", poster: t_callback_action },
  { id: 'razorpay-action', article: 'actions/create-a-razorpay-action', category: 'actions', title: "Create a Razorpay action", length: '1:22',
    description: "A Razorpay action creates a payment link for a customer from inside a chat.", poster: t_razorpay_action },
  { id: 'email-action', article: 'actions/email-action', category: 'actions', title: "Create an email action", length: '0:29',
    description: "An email action sends an email through your SMTP server when the story reaches it, then can reply in the chat.", poster: t_email_action },
  { id: 'pyscript-action', article: 'actions/pyscript-action', category: 'actions', title: "Create a Pyscript action", length: '1:16',
    description: "A Pyscript action runs a short Python script when the bot reaches that step and can send the result to the user.", poster: t_pyscript_action },
  { id: 'integration-token', article: 'channels-and-deployment/create-an-integration-token', category: 'channels-and-deployment', title: "Create and revoke an integration token", length: '0:37',
    description: "Create a token that lets an outside system call your bot, then revoke it when you no longer need it.", poster: t_integration_token },
  { id: 'deploy', article: 'channels-and-deployment/deploy-the-chat-widget', category: 'channels-and-deployment', title: "Deploy the chat widget on a web page", length: '0:32',
    description: "Generate the chat widget code in kAIron and add it to a web page so visitors can talk to your bot.", poster: t_deploy },
  { id: 'manage-members', article: 'channels-and-deployment/manage-members', category: 'channels-and-deployment', title: "Invite a member to your bot", length: '0:30',
    description: "Invite a colleague to your bot by email and choose what they are allowed to do.", poster: t_manage_members },
  { id: 'stories-and-responses', article: 'conversation-design/create-intents-for-responses', category: 'conversation-design', title: "Create intents for your responses", length: '1:33',
    description: "Learn how intents, utterances and stories fit together, then create the four intents used in the response types guides.", poster: t_stories_and_responses },
  { id: 'forms-and-slots', article: 'conversation-design/slots', category: 'conversation-design', title: "Create slots to store answers", length: '1:03',
    description: "A slot stores one value from the user, such as a name or an age.", poster: t_forms_and_slots },
  { id: 'training-data', article: 'knowledge-and-ai/training-data-and-model', category: 'knowledge-and-ai', title: "Upload training data and download the model", length: '1:03',
    description: "Download the training files of your bot, upload a training ZIP, and download the trained model.", poster: t_training_data },
  { id: 'collection-upload', article: 'knowledge-and-ai/upload-a-collection', category: 'knowledge-and-ai', title: "Upload a custom collection", length: '1:03',
    description: "Upload a CSV file as a named collection, so your bot can read its records.", poster: t_collection_upload },
  { id: 'action-logs', article: 'monitor/action-logs', category: 'monitor', title: "Read the action logs", length: '0:37',
    description: "See every action your bot ran, with its name, the user message, the time and the status.", poster: p_action_logs },
  { id: 'analytics-pipeline', article: 'monitor/analytics-pipeline-email-action', category: 'monitor', title: "Create an email action for an analytics pipeline", length: '1:12',
    description: "Create an email action that an analytics pipeline can run when a callback finishes.", poster: p_analytics_pipeline },
  { id: 'bot-analytics', article: 'monitor/bot-analytics', category: 'monitor', title: "Read the Bot Analytics dashboard", length: '0:44',
    description: "Open the Bot Analytics dashboard and read the first widgets, from conversations to user metrics.", poster: p_bot_analytics },
  { id: 'train-bot', article: 'test-and-train/build-a-bot-you-can-train', category: 'test-and-train', title: "Build a small bot you can train", length: '1:41',
    description: "Create one intent, one response and one story, so the bot has something to learn before you train it.", poster: t_train_bot },
  { id: 'lifecycle', article: 'test-and-train/build-a-feature-to-delete', category: 'test-and-train', title: "Build a small feature to test the delete flow", length: '2:46',
    description: "Create an intent, a response and a story so you can train the bot, delete the parts and see the bot forget them.", poster: t_lifecycle },
  { id: 'chat-history', article: 'monitor/chat-history', category: 'monitor', title: "Read and download your chat history", length: '0:35',
    description: "Review every message your bot received, see the intent it matched, and download the history as a CSV file.", poster: p_chat_history },
  { id: 'logs-download', article: 'monitor/download-logs', category: 'monitor', title: "Download logs", length: '0:37',
    description: "Export one type of log for a chosen period, for example to share action runs with your team.", poster: p_logs_download },
  { id: 'bot-feedback', article: 'test-and-train/rate-bot-replies', category: 'test-and-train', title: "Rate a bot reply", length: '0:31',
    description: "Mark a reply with a thumbs-up or thumbs-down in the chat window and add a comment.", poster: t_bot_feedback },
  { id: 'chat-testing', article: 'test-and-train/test-in-the-chat-window', category: 'test-and-train', title: "Test every story in the chat window", length: '0:29',
    description: "Send one question per story and check that each reply matches the response you set up.", poster: t_chat_testing },
  { id: 'reset-slot-action', article: 'actions/reset-slot-action', category: 'actions', title: "Add a Reset Slot action to your chatbot", length: '0:49',
    description: "A Reset Slot action changes the value of one or more slots when the bot reaches that step in a story.", poster: t_reset_slot_action },
  { id: 'store-page-action', article: 'actions/store-page-action', category: 'actions', title: "Add a Store Page action to your chatbot", length: '0:42',
    description: "A Store Page action stores a page name for a sender when the bot reaches that step in a story.", poster: t_store_page_action },
  { id: 'google-action', article: 'actions/google-action', category: 'actions', title: "Add a Google Search action to your chatbot", length: '0:41',
    description: "A Google Search action searches the web with a Google search engine when the bot reaches that step in a story.", poster: t_google_action },
  { id: 'two-stage-fallback-action', article: 'actions/two-stage-fallback-action', category: 'actions', title: "Set up the Two Stage Fallback action", length: '0:39',
    description: "The Two Stage Fallback action asks the user to confirm what they meant when the bot is not sure which intent matches.", poster: t_two_stage_fallback_action },
  { id: 'voice-action', article: 'actions/voice-action', category: 'actions', title: "Add a Voice action to your chatbot", length: '0:53',
    description: "A Voice action places a phone call through a telephony provider when the bot reaches that step in a story.", poster: t_voice_action },
  { id: 'live-agent-action', article: 'actions/live-agent-action', category: 'actions', title: "Set up the Live Agent action", length: '0:38',
    description: "The Live Agent action hands the conversation to a human agent and sets the messages the bot sends around the handover.", poster: t_live_agent_action },
  { id: 'simple-agent-action', article: 'actions/simple-agent-action', category: 'actions', title: "Add a Simple Agent action to your chatbot", length: '0:42',
    description: "A Simple Agent action hands a step of the conversation to one of the agents you have created for the bot.", poster: t_simple_agent_action },
  { id: 'database-action', article: 'actions/database-action', category: 'actions', title: "Add a Database action to your chatbot", length: '0:54',
    description: "A Database action looks up data in a FAQ table of type Payload and replies with a text you set.", poster: t_database_action },
  { id: 'schedule-action', article: 'actions/schedule-action', category: 'actions', title: "Add a Schedule action to your chatbot", length: '0:54',
    description: "A Schedule action runs another action at a time you set.", poster: t_schedule_action },
  { id: 'parallel-action', article: 'actions/parallel-action', category: 'actions', title: "Add a Parallel action to your chatbot", length: '1:18',
    description: "A Parallel action runs several actions at the same time when the bot reaches that step in a story.", poster: t_parallel_action },
  { id: 'callback-create', article: 'actions/create-a-callback-action', category: 'actions', title: "Create the callback action and an intent", length: '0:42',
    description: "Create the callback action that runs your callback, then add the intent that will start it.", poster: t_callback_create },
  { id: 'callback-connect', article: 'actions/connect-and-test-callback-action', category: 'actions', title: "Connect the callback action to a story and test it", length: '0:33',
    description: "Link the intent to the callback action in a story, train the bot and test it in the chat window.", poster: t_callback_connect },
  { id: 'razorpay-connect', article: 'actions/connect-and-test-razorpay-action', category: 'actions', title: "Connect the Razorpay action to a story and test it", length: '0:40',
    description: "Add an intent, link it to the Razorpay action in a story, train the bot and test the payment link in the chat window.", poster: t_razorpay_connect },
  { id: 'email-connect', article: 'actions/email-action-connect', category: 'actions', title: "Connect the email action to a story", length: '0:10',
    description: "Create an intent and a story so the bot runs your email action when the user asks for it.", poster: t_email_connect },
  { id: 'prompt-contexts', article: 'actions/prompt-action-contexts-and-options', category: 'actions', title: "Add contexts and save the prompt action", length: '0:12',
    description: "Give the LLM facts to answer from, check the advanced options, and save the prompt action.", poster: t_prompt_contexts },
  { id: 'pyscript-connect', article: 'actions/pyscript-action-connect-and-test', category: 'actions', title: "Connect, train and test the Pyscript action", length: '0:41',
    description: "Create an intent and a story for your Pyscript action, train the bot and test it in the chat window.", poster: t_pyscript_connect },
  { id: 'text-and-buttons', article: 'conversation-design/text-and-button-responses', category: 'conversation-design', title: "Create text and button responses", length: '0:12',
    description: "Create a plain text response and a response with two buttons.", poster: t_text_and_buttons },
  { id: 'link-and-image', article: 'conversation-design/link-and-image-responses', category: 'conversation-design', title: "Create link and image responses", length: '0:14',
    description: "Create a response that shows a link and a response that shows an image with a caption.", poster: t_link_and_image },
  { id: 'rule-stories', article: 'conversation-design/connect-responses-with-rule-stories', category: 'conversation-design', title: "Connect responses with rule stories", length: '0:26',
    description: "Create one rule story for each intent so the bot sends the matching response.", poster: t_rule_stories },
  { id: 'train-test-responses', article: 'conversation-design/train-and-test-responses', category: 'conversation-design', title: "Train and test your responses", length: '0:11',
    description: "Train the bot, then test the text, buttons and link responses in the chat window with slash commands.", poster: t_train_test_responses },
  { id: 'form-create', article: 'conversation-design/forms', category: 'conversation-design', title: "Create a form that asks questions", length: '0:17',
    description: "A form asks for several slots one by one and stores each answer.", poster: t_form_create },
  { id: 'form-prepare', article: 'conversation-design/prepare-intent-and-response-for-a-form', category: 'conversation-design', title: "Create an intent and a final response for a form", length: '0:08',
    description: "Add an intent that starts the form and a response that uses the slot values.", poster: t_form_prepare },
  { id: 'form-use', article: 'conversation-design/use-a-form-in-a-story', category: 'conversation-design', title: "Use a form in a story", length: '0:18',
    description: "Connect an intent, a form and a response in a story, then train and test the bot.", poster: t_form_use },
  { id: 'analytics-callback-schedule', article: 'monitor/analytics-pipeline-callback-and-schedule', category: 'monitor', title: "Create a callback and an analytics pipeline", length: '0:28',
    description: "Create a callback script, then schedule it in an analytics pipeline that triggers an email action.", poster: p2_analytics_callback_schedule },
  { id: 'analytics-widgets', article: 'monitor/bot-analytics-details', category: 'monitor', title: "Read the other analytics widgets", length: '0:17',
    description: "Read the Fallback, Trend Analysis, User Inputs Not In Training Data, Chat Feedback Metrics and Intents Before Dropoff widgets.", poster: p2_analytics_widgets },
  { id: 'delete-feature', article: 'test-and-train/delete-a-feature', category: 'test-and-train', title: "Delete the story, the response and the intent", length: '0:24',
    description: "Remove a feature from the bot by deleting its story first, then its response, then its intent.", poster: t_delete_feature },
  { id: 'retrain-confirm', article: 'test-and-train/retrain-and-confirm', category: 'test-and-train', title: "Train again and confirm the bot forgot the feature", length: '0:23',
    description: "Train the bot after the delete, then check that the old question gets the default reply and /greet still works.", poster: t_retrain_confirm },
  { id: 'run-training', article: 'test-and-train/run-a-training', category: 'test-and-train', title: "Run a training and read its status", length: '0:22',
    description: "Start a training run from Training History, follow its status until Done, then check the answer in the chat window.", poster: t_run_training },
  { id: 'train-test-before-delete', article: 'test-and-train/train-and-test-before-delete', category: 'test-and-train', title: "Train the bot and test the feature", length: '0:40',
    description: "Train the bot with the new feature, then ask the question in the chat window and read the answer.", poster: t_train_test_before_delete },
  { id: 'file-upload-chat', article: 'channels-and-deployment/file-upload-chat', category: 'channels-and-deployment', title: "File upload in chat", length: '0:42',
    description: "Turn on file upload for the chat client, then send a file to your bot from the chat window.", poster: t_file_upload_chat },
  { id: 'broadcast-notification', article: 'channels-and-deployment/broadcast-notification', category: 'channels-and-deployment', title: "One-time WhatsApp broadcast", length: '0:38',
    description: "Send a template message to a list of phone numbers once, over your WhatsApp channel.", poster: t_broadcast_notification },
  { id: 'broadcast-collection', article: 'channels-and-deployment/broadcast-collection', category: 'channels-and-deployment', title: "Broadcast from a custom collection", length: '0:45',
    description: "Pick the recipients of a broadcast from the records of a custom collection, with an optional filter.", poster: t_broadcast_collection },
  { id: 'broadcast-media', article: 'channels-and-deployment/broadcast-media', category: 'channels-and-deployment', title: "Broadcast media upload", length: '0:41',
    description: "Upload images, PDF files and videos that your broadcasts send, and manage them in the Broadcast Media tab.", poster: t_broadcast_media },
] as const;

export const videoById = (id: string) => videos.find((v) => v.id === id)!;
