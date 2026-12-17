import { Component } from '@angular/core';

import { DATA } from './customers';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'kb5649-app1';

  public data1: any[];

  constructor() {}

  ngOnInit(): void {
    this.data1 = DATA;
  }

}
