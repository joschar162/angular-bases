import { CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.component.html',
  styleUrl: './counter.component.css',
  changeDetection:ChangeDetectionStrategy.OnPush,
})
export class CounterComponent {
  counter = 10
  counterSignal = signal(10)


  aunmentarContador(value: number) {
    this.counter += value;
    this.counterSignal.update((current) => current + value);
  }
  disminuirContador(value: number) {
    this.counter -= value;
    this.counterSignal.update((current) => current - value);
  }
  resetearContador() {
    this.counter = 0;
    this.counterSignal.set(0);
  }

}
