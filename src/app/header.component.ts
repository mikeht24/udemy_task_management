import { Component } from "@angular/core";

@Component({
    selector: 'app-header',
    standalone: true, // ab angular 20 ist standalone defaultmässig auf true und man kann das weglassen
    templateUrl: './header.component.html'
})
export class HeaderComponent {}