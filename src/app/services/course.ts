import { HttpClient } from '@angular/common/http';
import { inject, Inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Course } from '../types/Course';


@Injectable({
  providedIn: 'root'
})
export class CourseService {
  private api = `${environment.apiUrl}/Courses`;
  private http = inject(HttpClient);
  constructor() {}

  getCourses() {
    return this.http.get<Course[]>(this.api);
  }

  addCourse(course: Omit<Course, 'id' | 'createdAt'>) {
    return this.http.post<Course>(this.api, course);
  }

  deleteCourse(id: number) {
    return this.http.delete(`${this.api}/${id}`);
  }
}
