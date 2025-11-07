import { Component, inject } from '@angular/core';
import { Course } from '../../types/Course';
import { CourseService } from '../../services/course';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-course-list',
  templateUrl: './course-list.html',
  standalone: true, // אם את משתמשת ב־standalone components
  imports: [CommonModule, FormsModule, IonicModule]

})
export class CourseListComponent {
  private readonly courseService = inject(CourseService);

  courses: Course[] = [];

  newCourse: Omit<Course, 'id' | 'createdAt'> = {
    name: '',
    description: '',
    durationHours: 0
  };

  constructor() {
    this.load();
  }

  load(): void {
    this.courseService.getCourses().subscribe(data => {
      this.courses = data;
    });
  }

  add(): void {
    this.courseService.addCourse(this.newCourse).subscribe(() => {
      debugger;
      this.newCourse = { name: '', description: '', durationHours: 0 };
      this.load();
    });
  }

  delete(id: number): void {
    this.courseService.deleteCourse(id).subscribe(() => {
      this.load();
    });
  }
}
