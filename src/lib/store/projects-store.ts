"use client";

import { create } from "zustand";
import type { EdmProject } from "../types";
import { mockProjects } from "../mock-data";

function genId() {
  return `proj-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

interface ProjectsState {
  projects: EdmProject[];
  loading: boolean;
  loadProjects: () => void;
  addProject: (name: string, description: string) => EdmProject;
  deleteProject: (id: string) => void;
  updateProject: (id: string, updates: Partial<EdmProject>) => void;
}

export const useProjectsStore = create<ProjectsState>((set, get) => ({
  projects: [],
  loading: true,

  loadProjects: () => {
    // Simulate API call
    setTimeout(() => {
      set({ projects: [...mockProjects], loading: false });
    }, 300);
  },

  addProject: (name, description) => {
    const now = new Date().toISOString();
    const project: EdmProject = {
      id: genId(),
      name,
      description,
      status: "draft",
      createdAt: now,
      updatedAt: now,
    };
    set((state) => ({ projects: [project, ...state.projects] }));
    return project;
  },

  deleteProject: (id) =>
    set((state) => ({
      projects: state.projects.filter((p) => p.id !== id),
    })),

  updateProject: (id, updates) =>
    set((state) => ({
      projects: state.projects.map((p) =>
        p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
      ),
    })),
}));
