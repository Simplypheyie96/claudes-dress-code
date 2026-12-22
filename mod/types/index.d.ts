/** What one chat wears. Each part is an id from its own list; `hasGarden` is the row of little drawings, plants or not; `isStill` stops everything moving. */
export type Look = { color: string; pattern: string; font: string; hasGarden: boolean; isStill?: boolean }

/** A finished reply: its place in the chat, and whether it's the newest. */
export type Reply = { n: number; isLatest: boolean }

/** What stays with a chat when it is resumed, copied, rewound or compacted: its boxed replies, by `idOf`, how many there were, and its own look. */
export type Chat = { ids: string[]; n: number; look: Look | null }

declare module 'claude-code' {
  interface PluginState {
    'dress-code': {
      /** One value per final reply, by its text, set as soon as it's written. */
      final: StateFamily<Reply>
      /** `turnId` is missing on a reply from before this session. */
      latest: { id: string; n: number; turnId?: string }
      chat: Chat
      /** What this chat wears now. */
      look: Look
      /** What every chat wears, unless it was given a look of its own. */
      every: Look
      /** This chat has a look of its own. */
      isOwn: boolean
      /** What the picker changes: this chat, or every chat. */
      isForAll: boolean
      /** The part of the picker that shows. */
      tab: 'colour' | 'box' | 'font'
      /** The name of the person's own font, or ''. */
      own: string
      /** The fonts are set up, by the person's own word. */
      hasFonts: boolean
      /** The font files are on this computer. */
      hasFiles: boolean
      /** What the last press did, shown at the foot of the picker. */
      note: string
    }
  }
}
