// Portfolio projects from public/assets/projects.json, loaded once and shared by Home and Portfolio.
import { ref } from 'vue';

const projects = ref([]);
let request = null;

export const useProjects = () => {
  if (!request) {
    request = fetch('/assets/projects.json')
      .then((response) => {
        if (!response.ok) throw new Error(response.statusText);
        return response.json();
      })
      .then((data) => {
        projects.value = data;
      })
      .catch((error) => {
        request = null;
        console.error('Error loading project data:', error);
      });
  }
  return { projects };
};
