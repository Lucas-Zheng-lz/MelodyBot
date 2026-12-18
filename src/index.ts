import { App } from "@slack/bolt";
import { config } from "dotenv";
import { channel } from "node:diagnostics_channel";
import { text } from "node:stream/consumers";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event("member_joined_channel", async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`Hello <@${event.user}>! Care to stay and listen to some melodies?`)
        }
  });

    app.message('Melody', async ({message, say}) => {
        if (message.subtype !== undefined || !message.text) return;
            const text = message.text.toLowerCase();

            if (text.includes('how are you')) {
                const replies = [
                    "Good! How about yourself?",
                    "I'm doing fine. What about you?",
                    "Ughhhh.. Go away.",
                    "I'm finally finishing up this last piece.",
                    "Honestly, I'm not having the best day, but we all have bad days, right?"
                ]
                
                const randomreply = (replies[Math.floor(Math.random() * replies.length)]) ?? 'I am a string bruv!';
                await say(randomreply);
                

            }   else if (text.includes('what time is it')) {
                await say(`Time for you to get a watch. HAHAHA`)
           
            }   else if (text.includes('Hello')) {
                const replies = [
                    "Hi! I'm Melody. I loveeee making music. Wanna listen in?",
                    "Hello! My name is Melody, if you couldn't get guess from my name; I like making melodies",
                    "Wassup fam. Me nombre es Melody. Me gusta make musica.",
                    "Didn't see you there. I'm Melody, your local and favorite composer!",
                    "I'm Melody and I like composing music. Btw, I run this orchestra."
                ]
            
            }   else return undefined
    });
    
    await app.start(process.env.port || 3000);

    app.logger.info('Your Slack Bot is Running');
})();