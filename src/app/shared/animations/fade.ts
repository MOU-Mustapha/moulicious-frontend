import { animate, style, transition, trigger } from '@angular/animations';

export const fadeAnimation = trigger('fade', [
  transition('* <=> *', [
    style({ opacity: 0 }),
    animate('0.4s linear', style({ opacity: 1 })),
  ]),
]);

export const fadeAnimationSearch = trigger('fadeSearch', [
  transition(':enter', [
    style({ opacity: 0, transform: 'translateX(50px)' }),
    animate('0.2s ease-out', style({ opacity: 1, transform: 'translateX(0)' })),
  ]),
  transition(':leave', [
    animate(
      '0.2s ease-out',
      style({ opacity: 0, transform: 'translateX(-50px)' })
    ),
  ]),
]);

export const fadeSubmitMessage = trigger('fadeSubmit', [
  transition(':enter', [
    style({ opacity: 0, transform: 'translateX(30px)' }),
    animate('0.2s ease-out', style({ opacity: 1, transform: 'translateX(0)' })),
  ]),
  transition(':leave', [
    animate(
      '0.2s ease-out',
      style({ opacity: 0, transform: 'translateX(30px)' })
    ),
  ]),
]);

export const fadeUp = trigger('fadeUp', [
  transition(':enter', [
    style({ opacity: 0, transform: 'translateY(100%)' }),
    animate('0.4s ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
  ]),
  transition(':leave', [
    animate(
      '0.4s ease-out',
      style({ opacity: 0, transform: 'translateY(100%)' })
    ),
  ]),
]);

export const fadeDown = trigger('fadeDown', [
  transition(':enter', [
    style({ opacity: 0, transform: 'translateY(-100%)' }),
    animate('0.4s ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
  ]),
  transition(':leave', [
    animate(
      '0.4s ease-out',
      style({ opacity: 0, transform: 'translateY(-100%)' })
    ),
  ]),
]);
