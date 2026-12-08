import { mount } from 'svelte';
import AppearanceControls from './AppearanceControls.svelte';
import ComponentGallery from './gallery/ComponentGallery.svelte';
import DensityControls from './DensityControls.svelte';
import DailyWorkbench from './workbench/DailyWorkbench.svelte';
import { wireWorkspace } from './workspace.js';

const appearance = document.querySelector('#page-appearance');
if (appearance) mount(AppearanceControls, { target: appearance });

const target = document.querySelector('#density-enhanced');
const select = document.querySelector<HTMLSelectElement>('#density');
const sample = document.querySelector<HTMLElement>('#density-sample');
const previewDensity = document.querySelector<HTMLElement>('#preview-density');

if (target && select && sample && previewDensity) {
  mount(DensityControls, { target, props: { select, sample, status: previewDensity } });
}

const galleryTarget = document.querySelector('#component-gallery');
let gallery: { show: (active: boolean) => void } | undefined;

function showGallery(active: boolean) {
  if (active && !gallery && galleryTarget) gallery = mount(ComponentGallery, { target: galleryTarget });
  gallery?.show(active);
}

const dashboard = document.querySelector('#daily-workbench');
const workspace = document.querySelector<HTMLElement>('#workspace');
if (dashboard && workspace) {
  const workbench = mount(DailyWorkbench, { target: dashboard });
  wireWorkspace(workspace, workbench.showSection, showGallery);
}
