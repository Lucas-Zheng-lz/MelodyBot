import { App } from "@slack/bolt";
import { config } from "dotenv";
import { match } from "node:assert";
import { Channel, channel } from "node:diagnostics_channel";
import { resolve } from "node:dns";
import { text } from "node:stream/consumers";
import { fileURLToPath } from "node:url";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

const scores: Record<string, number> = {};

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

    app.command('/perform', async ({ command, ack, respond, say}) => {
        await ack();

        const replies = [
            "Here's my <https://www.youtube.com/watch?v=zSPMR9UdKuI|finest piece>",
            "I'll begin <https://www.youtube.com/watch?v=SSkL-n8zZ2U|performing now!>",
            "I'll show you a <https://www.youtube.com/watch?v=btAgNS3Zb_U&list=RDbtAgNS3Zb_U|good performance>",
            "One of my finest works will now be <https://www.youtube.com/watch?v=2M9UOPNQkUw&list=RD2M9UOPNQkUw|played>",
            "This performance will define this <https://www.youtube.com/watch?v=RtDFBe2Wofg&list=RDRtDFBe2Wofg|era!>",
            "This might be one of my <https://www.youtube.com/watch?v=8qvcIb0Vyqs|finest pieces.>",
            "Woweee this is <https://www.youtube.com/watch?v=1orXBxi7RmY|amazing>",
            "Truly a <https://www.youtube.com/watch?v=JnQG33YftIw|masterpiece to behold>",
            "I can really feel the love in this <https://www.youtube.com/watch?v=oQMVuEn_rNY|one.>",
            "Nothing beats one of my <https://www.youtube.com/watch?v=6P8x0TH2WpU|melodies.>"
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
        const currentScore= (scores[command.user_id] ?? 0) + 1;
        scores[command.user_id] = currentScore 

        if (currentScore%10 === 0) {
            await say(`<@${command.user_id}> is on a listening streak 🎵`);
        }
    });

    app.command('/compose', async ({ command, ack, say, client}) => {
        await ack();

        function generatePianoMelody(): Buffer {
            const sampleRate = 44100;
            const targetSamples = sampleRate * 15;
            const dataSize = targetSamples * 2;
            const buffer = Buffer.alloc(44 + dataSize)
            const scale = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25];
            const durations = [0.25, 0.25, 0.5, 0.5, 0.5, 0.75, 1]

            buffer.write('RIFF', 0);
            buffer.writeUInt32LE( 36 + dataSize, 4 );
            buffer.write('WAVE', 8);
            buffer.write('fmt ', 12);
            buffer.writeUInt32LE( 16, 16 );
            buffer.writeUInt16LE( 1, 20 );
            buffer.writeUInt16LE( 1, 22 );
            buffer.writeUInt32LE( sampleRate, 24 );
            buffer.writeUInt32LE( sampleRate * 2, 28 );
            buffer.writeUInt16LE( 2, 32 );
            buffer.writeUint16LE( 16, 34 );
            buffer.write( 'data', 36 );
            buffer.writeUint32LE(dataSize, 40);

            let currentSample = 0

            while (currentSample < targetSamples) {
                const freq = scale[Math.floor(Math.random() * scale.length)] ?? 261.63;
                const chosenDuration = durations[Math.floor(Math.random() * durations.length)] ?? 0.5;
                const noteSamples = Math.min(
                    Math.floor(sampleRate * chosenDuration),
                    targetSamples - currentSample
                );

                for (let i = 0; i < noteSamples; i++) {
                    const t = i / sampleRate;
                    const attack = Math.min(1, i / (sampleRate * 0.01));
                    const decay = Math.exp(-3 * (i / noteSamples));
                    const fundamental = Math.sin(2 * Math.PI * freq * t);
                    const overtone = 0.3 * Math.sin(2 * Math.PI * (freq * 2) * t);
                    const sample = (fundamental + overtone) * attack *decay * 0.5;
                    buffer.writeUint16LE(Math.floor(sample * 32767), 44 + (currentSample + i) * 2);
                }
                currentSample += noteSamples;
            }

            return buffer;
        }

        function generateViolinMelody(): Buffer {
            const sampleRate = 44100;
            const targetSamples = sampleRate * 15;
            const dataSize = targetSamples * 2;
            const buffer = Buffer.alloc(44 + dataSize)
            const scale = [196.00, 220.00, 246.94, 293.66, 329.63, 392.00, 440.00];
            const durations = [0.4, 0.5, 0.75, 0.75, 1.2]

            buffer.write('RIFF', 0);
            buffer.writeUInt32LE( 36 + dataSize, 4 );
            buffer.write('WAVE', 8);
            buffer.write('fmt ', 12);
            buffer.writeUInt32LE( 16, 16 );
            buffer.writeUInt16LE( 1, 20 );
            buffer.writeUInt16LE( 1, 22 );
            buffer.writeUInt32LE( sampleRate, 24 );
            buffer.writeUInt32LE( sampleRate * 2, 28 );
            buffer.writeUInt16LE( 2, 32 );
            buffer.writeUint16LE( 16, 34 );
            buffer.write( 'data', 36 );
            buffer.writeUint32LE(dataSize, 40);

            let currentSample = 0

            while (currentSample < targetSamples) {
                const freq = scale[Math.floor(Math.random() * scale.length)] ?? 293.66;
                const chosenDuration = durations[Math.floor(Math.random() * durations.length)] ?? 0.5;
                const noteSamples = Math.min(
                    Math.floor(sampleRate * chosenDuration),
                    targetSamples - currentSample
                );

                let phase = 0;
                const attackSamples = Math.floor(sampleRate * 0.08);
                const releaseSamples = Math.floor(sampleRate * 0.08);
                for (let i = 0; i < noteSamples; i++) {
                    const t = i / sampleRate;
                    
                    let envelope = 1.0;
                    if (i < attackSamples) {
                        envelope = i / attackSamples;
                    }   else if (i > noteSamples / releaseSamples) {
                        envelope = (noteSamples - i) / releaseSamples;
                    }

                    const vibratoDepth = Math.min(1, t * 3 ) * 0.006;
                    const instantFreq = freq * (1 + vibratoDepth * Math.sin(2 * Math.PI * 5.5 * t));

                    phase += instantFreq / sampleRate;
                    phase -= Math.floor(phase);
                    
                    const saw = 2 * phase - 1;
                    const sine = Math.sin(2 * Math.PI * phase);
                    const rawWave = 0.45 * saw + 0.55 * sine;

                    const sample = rawWave * envelope * 0.4;

                    
                    buffer.writeUint16LE(Math.floor(sample * 32767), 44 + (currentSample + i) * 2);
                }
                currentSample += noteSamples;
            }

            return buffer;
        }

        const replies = [
            "This might become of my finest pieces.>",
            "I can't belive I made this.>",
            "I can't wait to perform this.>",
            "It was a blast making this one.>",
            "I want to keep creating>"
        ];

        const chooseInstrument = [
            generatePianoMelody(),
            generateViolinMelody()
        ];

        const randomreply = (replies[Math.floor(Math.random() * replies.length)]) ?? 'I am a string bruv!';
        const melody = (chooseInstrument[Math.floor(Math.random() * chooseInstrument.length)]) ?? generatePianoMelody();

        await say('Wait for 10 seconds, as I cook up a fresh melody just for you.')
        await new Promise((resolve) => setTimeout(resolve, 10000));

        await client.filesUploadV2({
            channel_id: command.channel_id,
            file: melody,
            filename: "Melody's New Compostion!",
            title: "🎵 Enjoy Melody's Newly Created Work",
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
        const currentScore= (scores[command.user_id] ?? 0) + 1;
        scores[command.user_id] = currentScore 

        if (currentScore%10 === 0) {
            await say(`<@${command.user_id}> is on a listening streak 🎵`);
        }

    });

    app.command('/toplisteners', async ({ command, ack, respond}) => {
        await ack();

        const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);

        if (sorted.length === 0) {
            await respond("No one has played Melody's Melodies :cryin:");
            return;
        }

        const text = sorted
            .map(([userId, count], i) => `${i + 1}. <@${userId}>: *${count}*`)
            .join('\n');

        await respond({
            response_type: "in_channel",
            text: `*🎼Melody's Top Listeners\n${text}`
        });



    });

    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack Bot is Running');
})();