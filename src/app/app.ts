import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CourseListComponent } from "./components/course-list/course-list";
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CourseListComponent, IonicModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
  standalone: true
})
export class App {
  protected readonly title = signal('course-manager-client');
}
