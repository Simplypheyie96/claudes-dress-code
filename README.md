# Claude’s Dress Code

![One chat wearing four looks: Sweet drip, Sparkle, Pixel and Neon corners](pictures/cover.png)

Claude’s Dress Code is a free plugin that changes how your Claude Code chats look in the Claude desktop app. It works in the Code tab only, so your normal Claude chats stay the same.

It does two useful things. It puts Claude’s final answer in a decorated box, so you can find it right away under all the steps Claude took to get there. And it lets you give each chat its own colour, box and font, so you can tell your chats apart at a glance.

The messages you send get a matching frame, so both sides of the chat belong together.

You can mix any of these:

- **20 colours**, each with a light and a dark version.
- **16 boxes** for Claude’s final answer, each with a matching frame for your own messages.
- **10 fonts** that are easy to read, including two for people who like code letters.

Jump to: [See the boxes](#see-the-boxes) · [Before you install](#before-you-install) · [Install it](#install-it) · [Use it](#use-it) · [Fonts](#fonts) · [Fix a problem](#fix-a-problem) · [Remove it](#remove-it)

This is an independent, open source plugin. It is not made or endorsed by Anthropic.

## See the boxes

In each picture, the small frame at the top is a message you send. The big box under it is Claude’s final answer. The decorations move on the newest answer only, and the small drawings at the bottom grow by one with every answer. Press a picture to see it bigger.

**Made by hand**

<p>
  <img src="pictures/boxes/crayon.svg" width="24%" alt="Crayon">
  <img src="pictures/boxes/cut.svg" width="24%" alt="Cut paper">
  <img src="pictures/boxes/stitch.svg" width="24%" alt="Stitched patch">
  <img src="pictures/boxes/tape.svg" width="24%" alt="Paper tape">
</p>

**Paper and nature**

<p>
  <img src="pictures/boxes/leafy.svg" width="24%" alt="Leafy edge">
  <img src="pictures/boxes/wash.svg" width="24%" alt="Watercolour">
  <img src="pictures/boxes/notebook.svg" width="24%" alt="Ruled notebook">
  <img src="pictures/boxes/stamp.svg" width="24%" alt="Postage stamp">
</p>

**Games and comics**

<p>
  <img src="pictures/boxes/manga.svg" width="24%" alt="Manga ink">
  <img src="pictures/boxes/talk.svg" width="24%" alt="Game talk box">
  <img src="pictures/boxes/pixel.svg" width="24%" alt="Pixel">
  <img src="pictures/boxes/card.svg" width="24%" alt="Trading card">
</p>

**Bright, sweet and simple**

<p>
  <img src="pictures/boxes/neon.svg" width="24%" alt="Neon corners">
  <img src="pictures/boxes/sparkle.svg" width="24%" alt="Sparkle">
  <img src="pictures/boxes/drip.svg" width="24%" alt="Sweet drip">
  <img src="pictures/boxes/plain.svg" width="24%" alt="Plain">
</p>

These are the fonts:

![The 10 fonts, each introducing itself in a chat bubble](pictures/fonts.png)

## Before you install

Please read this part first. It is short.

- **It is for Claude Code in the Claude desktop app.** It works in the Code tab, not in normal Claude chat. In a terminal you only get a simple outline around the answer, because a terminal can’t show pictures. It was made and tested on a Mac.
- **Only install plugins you trust.** A plugin is code that runs inside Claude on your computer, and that is true for this one too. All of its code is in the `mod/hooks` folder, so you can read it, or ask Claude to read it for you.
- **You may see a warning when you install it.** Claude can’t fully check plugins that draw with code, so it says so. That is a good reason to look at the code first.
- **What it reads:** the finished answers in your open chat, so it knows which one to put in a box. It has no code that sends anything over the internet.
- **What it saves:** the look you picked, how many answers each chat has, and a short code for each answer so its box can come back later. The code doesn’t contain any of your text. All of this stays on your own computer.
- **What it adds:** three font files, and only if you press **Add the fonts**.
- **It does not use up your Claude limit.** The app draws everything after the answer is finished.
- **Turn off other themes first.** If you use another theme or reply box plugin, the two will draw on top of each other.
- **If moving things bother you**, you can stop them with one press. See [Use it](#use-it). They also stop by themselves if your computer is set to reduce motion.

## Install it

There are three ways. Pick the one you like.

### 1. Ask your Claude to do it

Open a chat in the Code tab, then copy this whole message and send it:

```text
Please install Claude's Dress Code for me. It is a plugin that changes how my
Claude chats look.
It lives here: https://github.com/Simplypheyie96/claudes-dress-code

Please do it in this order:

1. Read the README on that page. Then read the code in the mod/hooks folder.
   Tell me in a few plain sentences what the plugin does and if anything in it
   worries you. Wait for my yes before you go on.
2. Run "claude --version". It should be 2.1.354 or newer. If the command is
   missing or older, use the one at $CLAUDE_CODE_EXECPATH instead. If that one
   is older too, ask me to update the Claude app.
3. Run "claude plugin list". If I already have another theme or reply box
   plugin turned on, tell me its name and ask me before you turn it off.
4. Run this command:
   claude plugin install dress-code --marketplace Simplypheyie96/claudes-dress-code
5. Run "claude plugin list" again and make sure dress-code is there and turned
   on. If something failed, show me the exact error and stop.
6. Then tell me the steps that only I can do, one at a time:
   - Quit the Claude app and open it again. I only have to do this once.
   - Press "Change look" under the message box and pick a colour and a box.
   - If I want the extra fonts, walk me through the Fonts part of the README.

Please don't change anything else on my computer.
```

Claude does the installing. You do the last few steps, because only you can press buttons in the app.

### 2. Do it in the app

If you search for Claude’s Dress Code on the **Plugins** page, you won’t find it. It isn’t in that list yet, so you add it from GitHub instead:

1. Press **+** beside the message box. Choose **Plugins**, then **Manage plugins**.
2. Press **Add** at the top right. Choose **Add marketplace**, then **Add from a repository**.
3. Type `Simplypheyie96/claudes-dress-code` and press **Sync**.
4. Add **Claude’s Dress Code** from the list.

### 3. Do it in a terminal

Run `claude update` first, because an older version will refuse the plugin. Then run:

```
claude plugin install dress-code --marketplace Simplypheyie96/claudes-dress-code
```

### The last step, for all three

Quit the Claude app and open it again. All your chats will have the plugin, and you only do this once.

If you’d rather keep the app open, send `/reload-plugins` in each open chat instead. It has to be the whole message, with nothing before or after it.

You will know it worked when you see **Change look** in the row under the message box.

## Use it

![The picker open beside a chat](pictures/picker.png)

### Change how a chat looks

1. Press **Change look**, in the row under the message box. A panel opens beside your chat.
2. At the top, choose what you want to change. **This chat** changes only the chat you are in. **Every chat** changes all of them, except the ones you gave their own look.
3. Open the **Colour**, **Box** or **Font** tab and press the one you like. The chat changes right away, so you can try as many as you want.

If you change your mind about one chat, press **Go back to the look of every chat**.

### Stop the motion or hide the drawings

Press **Change look** and open the **Box** tab. The two buttons are at the bottom:

- **Keep it still** stops everything that moves. Press it again to bring the motion back.
- The **Hide** button takes away the small drawings under the answer.

### Type it instead

You can also type these. Each one has to be a message of its own.

| Type this | What it does |
|---|---|
| `/dress` | Opens the panel |
| `/dress crayon cherry` | Gives this chat the Crayon box in Cherry |
| `/dress all crayon cherry` | Gives every chat the Crayon box in Cherry |
| `/dress drawings` | Hides or shows the small drawings |

The colours are Cherry, Brick, Coral, Tangerine, Honey, Lemon, Lime, Fern, Mint, Teal, Sky, Cobalt, Navy, Lavender, Grape, Plum, Rose, Cocoa, Sand and Ink.

### Make the answer in the box easier to read

The plugin puts Claude’s last message in the box, but it doesn’t change what Claude writes. If you want that message to be short and clear, add this to your `CLAUDE.md` file, or ask Claude to add it for you:

```text
End every task with one message I can read on its own. Put the answer first, use plain words,
and tell me what you did, what went wrong and what I need to do next.
```

## Fonts

You can skip this part. Your chats keep the app’s own font until you finish these steps, and you only do them once.

1. Press **Change look**, open the **Font** tab, and press **Add the fonts**. On a Mac this puts three font files in your Fonts folder. On Windows or Linux, the panel shows you where the three files are, and you open and install them yourself.
2. Go to **Settings > Appearance > Code font** and type `Dress Code`.
3. Quit the app and open it again.
4. Go back to the **Font** tab and press **I've done this, use the fonts**.

**Good to know:** the Code font setting also changes code blocks and the Terminal panel. They will use Geist Mono.

The app only lets a plugin use one font name, so all 10 fonts are packed into one family called Dress Code.

**Use a font you own:** `tools/build-fonts.py` can add it to the family on your computer. Put its name in `~/Library/Fonts/DressCode-own.txt` and it shows up first in the panel. Only you will have it.

## Fix a problem

Try these two things first. You won’t lose the looks you picked.

1. Send `/reload-plugins` in the chat, as a message of its own. This makes the chat load its plugins again.
2. Quit the app and open it again.

If that didn’t help, look for your problem here:

| What you see | What to do |
|---|---|
| There is no **Change look** button | Update the Claude app. It was made on version 19.39161.7, and an older one may not show the button. Until then, send `/dress` to open the same panel. |
| `/dress` does nothing | Send it as a message of its own, not at the end of another message. |
| All the words look like code | Check that **Settings > Appearance > Code font** says `Dress Code`, then quit and reopen the app. Or choose **The app’s own** in the **Font** tab. |
| There are two boxes around one answer | Another reply box plugin is on. Turn it off in **Manage plugins**, then send `/reload-plugins`. |

A Claude update can’t harm your messages. If an update stops part of a look from working, that part goes back to how the app normally looks.

## Update it

You don’t have to update. When you want the newest version, run this, then quit the app and open it again:

```
claude plugin update dress-code@dress-code
```

## Remove it

1. If you added the fonts, clear **Settings > Appearance > Code font**, then delete the files that start with `DressCode-` from your Fonts folder.
2. Remove the plugin in **Manage plugins**, or run `claude plugin uninstall dress-code@dress-code`.
3. Send `/reload-plugins` in your open chats. They go back to how the app normally looks.

## Change the code

- `node tools/make-palettes.mjs` rebuilds the colours and checks each against the app's own contrast rules.
- `tools/build-fonts.py` rebuilds the font files. The top of the file says how.
- `node preview/bundle.mjs` rebuilds `preview/all-looks.html`, a page that shows every look.
- `claude plugin test mod` runs the tests.

## Licence

The code and drawings are MIT. The font files are under the SIL Open Font License 1.1, with every notice in `mod/fonts/LICENCES.txt`.
