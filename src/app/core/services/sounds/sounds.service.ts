import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class SoundsService {
  sounds: Record<string, HTMLAudioElement> = {};
  constructor() {
    this.sounds['sent'] = new Audio('assets/sounds/message-sent.mp3');
    this.sounds['received'] = new Audio('assets/sounds/message-received.mp3');
  }
  play(soundKey: 'sent' | 'received') {
    const sound = this.sounds[soundKey];
    if (sound) {
      sound.currentTime = 0;
      sound.play().catch((err) => console.warn('sound play error', err));
    }
  }
}
