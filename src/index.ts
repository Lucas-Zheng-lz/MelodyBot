import { App } from "@slack/bolt";
import { config } from "dotenv";
import { Channel, channel } from "node:diagnostics_channel";
import { text } from "node:stream/consumers";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event("member_joined_channel", async ({ event, say, client }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            const result = await say(`Hello <@${event.user}>! Care to stay and listen to some melodies?`)

        if (result.ts) {
            await client.reactions.add({
                channel: event.channel,
                timestamp: result.ts,
                name: "musical_keyboard"
            })
        }
        }
  });

    app.message(/melody!?/i, async ({message, say, client}) => {
        if (message.subtype !== undefined || !message.text) return;
            const text = message.text.toLowerCase();

            if (text.includes('how are you')) {
                const replies = [
                    "Good! How about yourself?",
                    "I'm doing fine. What about you?",
                    "Ughhhh.. Go away.",
                    "I'm finally finishing up this last piece.",
                    "Honestly, I'm not having the best day, but we all have bad days, right?"
                ];
                
                const randomreply = (replies[Math.floor(Math.random() * replies.length)]) ?? 'I am a string bruv!';
                const result = await say(randomreply);

                if (result.ts) {
                    await client.reactions.add({
                    channel: message.channel,
                    timestamp: result.ts,
                    name: "musical_keyboard"
            })
        }
                

            }   else if (text.includes('what time is it')) {
                const result = await say(`Time for you to get a watch. HAHAHA`)

                if (result.ts) {
                    await client.reactions.add({
                    channel: message.channel,
                    timestamp: result.ts,
                    name: "musical_keyboard"
            })
        }
           
            }   else if (text.includes('hello')) {
                const replies = [
                    "Hi! I'm Melody. I loveeee making music. Wanna listen in?",
                    "Hello! My name is Melody, if you couldn't get guess from my name; I like making melodies",
                    "Wassup fam. Me nombre es Melody. Me gusta make musica.",
                    "Didn't see you there. I'm Melody, your local and favorite composer!",
                    "I'm Melody and I like composing music. Btw, I run this orchestra."
                ];

                const randomreply = (replies[Math.floor(Math.random() * replies.length)]) ?? 'I am a string bruv!';
                const result = await say(randomreply);

                if (result.ts) {
                    await client.reactions.add({
                    channel: message.channel,
                    timestamp: result.ts,
                    name: "musical_keyboard"
            })
        }
            
            }   else { return undefined }

    });

    app.command('/approach', async ({ command, ack, respond}) => {
        await ack();

        await respond(`You approach Melody cautiously. You instantly feel a sense of both fear and warmth, as her angelic aura envelopes you... `)
    });

    app.command('/perform', async ({ command, ack, respond}) => {
        await ack();

        const replies = [
            "Here's my <https://www.youtube.com/watch?v=zSPMR9UdKuI|finest piece>",
            "I'll begin <https://www.youtube.com/watch?v=SSkL-n8zZ2U|performing now!>",
            "I'll show you a <https://www.youtube.com/watch?v=btAgNS3Zb_U&list=RDbtAgNS3Zb_U|good performance>",
            "One of my finest works will now be <https://www.youtube.com/watch?v=2M9UOPNQkUw&list=RD2M9UOPNQkUw|played>",
            "This performance will define this <https://www.youtube.com/watch?v=RtDFBe2Wofg&list=RDRtDFBe2Wofg|era!>"
        ];

        const randomreply = (replies[Math.floor(Math.random() * replies.length)]) ?? 'I am a string bruv!';
        await respond({
            text: randomreply,
            blocks: [
		{
			"type": "section",
			"text": {
				"type": "mrkdwn",
				"text": randomreply,
			},
        },
        {
            "type": "image",
            "image_url": "https://raw.githubusercontent.com/Lucas-Zheng-lz/MelodyBot/refs/heads/main/Art%20Assets/MusicdsikMelody.png",
            "alt_text": "Melody is performing"
		},
    ],
        });
    });

    app.command('/compose', async ({ command, ack, respond}) => {
        await ack();

        const replies = [
            "This might be one of my <https://www.youtube.com/watch?v=8qvcIb0Vyqs|finest pieces.>",
            "I can't belive I made <https://www.youtube.com/watch?v=1orXBxi7RmY|this.>",
            "I can't wait to perform <https://www.youtube.com/watch?v=JnQG33YftIw|this.>",
            "It was a blast making this <https://www.youtube.com/watch?v=oQMVuEn_rNY|one.>",
            "I want to keep on <https://www.youtube.com/watch?v=6P8x0TH2WpU|creating>"
        ];

        const randomreply = (replies[Math.floor(Math.random() * replies.length)]) ?? 'I am a string bruv!';
        await respond({
            text: randomreply,
            blocks: [
		{
			"type": "section",
			"text": {
				"type": "mrkdwn",
				"text": randomreply,
			},
        },
        {
            "type": "image",
            "image_url": "https://raw.githubusercontent.com/Lucas-Zheng-lz/MelodyBot/refs/heads/main/Art%20Assets/MusicdsikMelody.png",
            "alt_text": "Melody is performing"
		},
    ],
        });
    });

    
    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack Bot is Running');
})();