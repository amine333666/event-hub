import { Component } from '@angular/core';

@Component({
  selector: 'app-pied-page',
  standalone: true,
  template: `
    <footer class="pied-page">
      <p>EventHub — ISET Radès · 2e année DSI (2026-2027)</p>
    </footer>
  `,
  styles: [`
    .pied-page { text-align: center; padding: 1.5rem; margin-top: 2rem; border-top: 1px solid #e5e7eb; color: #6b7280; }
  `],
})
export class PiedPage {}
