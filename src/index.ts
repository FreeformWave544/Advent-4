import { App } from "@slack/bolt";
import { conversationContext } from "@slack/bolt/dist/conversation-store.js";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`Welcome to the land of wet, <@${event.user}> ! :3`)
            
        }
    });
    app.message(':wave:', async ({ message, say, client }) => {
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'file_share' ||
            message.subtype === 'thread_broadcast'
        ) {
            await client.reactions.add( { channel: message.channel, timestamp: message.ts, name: 'freeformwave-catboy-femboy-furry' } )
            await say(`<@${message.user}> has been kind!`)
            await say(`:freeformwave-catboy-femboy-furry:`)
        }
        });


    await app.start(process.env.PORT || 3000);
    app.logger.info('Slack bot is RUNNING! (Somehow...)');
})();
