export const playZenBell = () => {
    try {
        const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
        if (!AudioContext) return;

        const ctx = new AudioContext();
        const osc = ctx.createOscillator();
        const gainNode = ctx.createGain();

        osc.connect(gainNode);
        gainNode.connect(ctx.destination);

        // Zen Bell / Gong characteristics
        // Frequency: ~200Hz - 400Hz (Low, warm)
        // Waveform: Sine or Triangle
        // Envelope: Fast attack, very long decay

        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, ctx.currentTime); // A4
        osc.frequency.exponentialRampToValueAtTime(320, ctx.currentTime + 1.5); // Pitch drop slightly

        // Gain Envelope
        gainNode.gain.setValueAtTime(0, ctx.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 0.05); // Attack
        gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 4.0); // Long decay

        osc.start();
        osc.stop(ctx.currentTime + 4.5);
    } catch (e) {
        console.error("Audio play failed", e);
    }
};

export const requestNotificationPermission = () => {
    if ('Notification' in window && Notification.permission !== 'granted') {
        Notification.requestPermission();
    }
}

export const sendNotification = (title: string, body: string) => {
    if ('Notification' in window && Notification.permission === 'granted') {
        new Notification(title, { body });
    }
}
