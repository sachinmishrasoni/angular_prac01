import { Component, OnInit } from '@angular/core';
import { DummyComponent } from '../../Compo/dummy/dummy.component';

declare var bootstrap: any;

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [DummyComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {

  ngOnInit(): void {
    // const tooltipTriggerList = Array.from(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    // [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl));

    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    const tooltipList = tooltipTriggerList.map((tooltipTriggerEl: HTMLElement) => {
      return new bootstrap.Tooltip(tooltipTriggerEl);
    });
  }
  dummyData: string = 'This data from parent comonent.';
  childData: string | undefined;

  childrenFunc(value: string): void {
    this.childData = value;
  }
}
