import { Component, signal } from "@angular/core";


@Component({
  selector: 'app-counter',   
  templateUrl: './counter.html',  
  styleUrls: ['./counter.css']
})  
export class CounterPage {
  counter = 0;
  counterSignal = signal(10);

  increaseBy(value: number) {
    this.counter += value;
    this.counterSignal.update( current => current + value );
  }
  resetCounter() {
    this.counter = 0;
    this.counterSignal.set(0);
  }

} 