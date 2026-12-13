// The React Native car agent's notification card (src/redesign/NotificationExplainer.tsx, a React screen, not synced). The shared
// wake word module (src/rn/wakeword/index.ts) imports it for the RN app's background listening, which this app does not use (it
// only takes defaultAudioRoutingConfig from that module), so the card resolves at once here. Mapped by scripts/build.mjs.
export const NOTIFICATION_PERMISSION_REASON = '';
export function explainNotificationPermission(): Promise<void> {
    return Promise.resolve();
}
