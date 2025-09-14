import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-dummy',
  standalone: true,
  imports: [],
  templateUrl: './dummy.component.html',
  styleUrl: './dummy.component.css'
})
export class DummyComponent  {
  @Input() data: any;
  @Output() childrenFuncEvent = new EventEmitter<string>();

  childData: string = 'Data from child component.';

  ngOnInit(){
    this.childrenFuncEvent.emit(this.childData);
  }
}
