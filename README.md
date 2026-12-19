<img width="1600" height="600" alt="HackClub Melody Banner" src="https://github.com/user-attachments/assets/f73fd7a2-a624-4cae-b77f-757697dface8" />

# 🎹 Melody

## What Is It

**Melody** is a graceful corgi who loves to compose and perform her own melodies.

Melody is also a custom, music-themed character Slack bot that was built for HackClub Advent Day 4. This bot comes with a decent number of features. Some are centered around melodies/music.

## Features
- **Channel Welcome Greeter:** Melody is always watching out for new friends and audience members. She always automatically greets people when they join the divine-orchestra channel on Slack. 
- **Conversational Messages: ** She's always listening for her name "Melody". When "Melody" is sent in a text along with one of the questions below, a randomly chosen phrase is used to respond.
  - *"Hello"* — Introduces herself with various musical greetings.
  - *"How are you"* — Gives a random mood/status update.
  - *"What time is it"* — Replies with a classic watch joke.
- **Slash Commands:**
  - `/approach` — Shares a third-person narration of you approaching Melody.
  - `/perform` — Sends a random playful phrase and a cool music disc image, which includes a random song hyperlink. 
  - `/compose` — Sends a different list of random playful phrases and the same cool music disc image, which includes a freshly generated song (yes, she composes songs). The composed song is randomly "piano" or "violin".
  - `/top listeners` — Shows the leaderboard for who are Melody's top fans around the world.
- **Listening Streaks**
  - Melody mentions that you are on a listening streak every 10 listens, aka 10 `/perform`s or `/compose`s.
- **Auto Reactions:**
  - Melody always reacts to her own messages with a piano emoji, like this: 🎹.

## Her Profile Picture and some art
<p align="center">
  <img width="48%" alt="HackClub Melody Profile Picture" src="https://github.com/user-attachments/assets/2725688d-a5d1-41f7-950b-489f831ebbc8" />

  <img width="48%" alt="MusicdsikMelody" src="https://github.com/user-attachments/assets/04888c84-3980-4069-9435-6588f42987cb" />
</p>

I really enjoyed drawing this profile picture of Melody in Clip Studio Paint. However, it did take quite some time.

## Demo
Try Melody live in the Hack Club Slack channel:  
**[Join the channel on Slack](https://hackclub.enterprise.slack.com/archives/C0CTWLUNR0R)**

## Built With
- **Language:** TypeScript
- **Runtime:** Node.js
- **Framework:** [Slack Bolt (`@slack/bolt`)](https://slack.dev)
- **Utilities:** `dotenv` (for environment variable management)
- **Local Development / Tunneling:** `ngrok`
- Thank you to HackClub Nest for the Free Slack Bot Hosting!!!
