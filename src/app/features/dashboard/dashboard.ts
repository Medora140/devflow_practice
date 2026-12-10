import { Component, computed, inject } from '@angular/core';
import { RouterLink, Router } from '@angular/router';

import { ProjectsApiService } from '../projects/data-access/projects-api.service';
import { TasksApiService } from '../projects/data-access/tasks-api.service';

@Component({
  imports: [RouterLink],
  selector: 'app-dashboard',
  styleUrl: './dashboard.scss',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  private readonly router = inject(Router);
  private projectsService = inject(ProjectsApiService);
  private readonly tasksService = inject(TasksApiService);

  readonly userName = 'there';
  readonly dateLabel = new Date()
    .toLocaleDateString(undefined, {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    })
    .toUpperCase();

  readonly projects = computed(() => {
    const tasks = this.tasksService.tasks();

    return this.projectsService
      .projects()
      .slice(0, 5)
      .map((project) => {
        const projectTasks = tasks.filter((task) => task.projectId === project.id);

        const completed = projectTasks.filter((task) => task.status === 'Completed').length;

        const progress = projectTasks.length
          ? Math.round((completed / projectTasks.length) * 100)
          : project.progress;

        return {
          ...project,
          code: project.id,
          progress,
          tasks: `${completed}/${projectTasks.length}`,
          displayStatus: project.status,
        };
      });
  });
  readonly stats = computed(() => {
    const projects = this.projectsService.projects();
    const tasks = this.tasksService.tasks();
    return [
      {
        label: 'Total Projects',
        value: String(projects.length),
        change: 'In this workspace',
      },
      {
        label: 'Tasks Completed',
        value: String(tasks.filter((task) => task.status === 'Completed').length),
        change: `of ${tasks.length} sample tasks`,
      },
      {
        label: 'In Progress',
        value: String(tasks.filter((task) => task.status === 'In Progress').length),
        change: 'Tasks across projects',
      },
      {
        label: 'Team Members',
        value: '4',
        change: 'Sample workspace members',
      },
    ];
  });
  readonly activities = [
    {
      initials: 'JD',
      person: 'James Davis',
      action: 'completed',
      target: 'Login page UI',
      time: '10 min ago',
      color: 'var(--color-info-tint)',
      textColor: 'var(--color-info-dark)',
    },
    {
      initials: 'SL',
      person: 'Sarah Lee',
      action: 'created a task in',
      target: 'Mobile Application ',
      time: '35 min ago',
      color: 'var(--color-pink-bg)',
      textColor: 'var(--color-pink)',
    },
    {
      initials: 'MK',
      person: 'Michael Kim',
      action: 'updated',
      target: 'API Integration',
      time: '1 hour ago',
      color: 'var(--color-success-tint)',
      textColor: 'var(--color-success)',
    },
  ];
}
