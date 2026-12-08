import { mount } from 'svelte';
import PersonalWorkbench from './PersonalWorkbench.svelte';

const target = document.querySelector('#personal-workbench');
if (target) {
  target.replaceChildren();
  mount(PersonalWorkbench, { target });
}
