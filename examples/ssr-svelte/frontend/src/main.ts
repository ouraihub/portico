import { mount } from 'svelte';
import ComponentGallery from './gallery/ComponentGallery.svelte';
import DensityControls from './DensityControls.svelte';
import DailyWorkbench from './workbench/DailyWorkbench.svelte';

const target = document.querySelector('#density-enhanced');
const select = document.querySelector<HTMLSelectElement>('#density');
const sample = document.querySelector<HTMLElement>('#density-sample');

if (target && select && sample) {
  mount(DensityControls, { target, props: { select, sample } });
}

const gallery = document.querySelector('#component-gallery');
if (gallery) mount(ComponentGallery, { target: gallery });

const dashboard = document.querySelector('#daily-workbench');
if (dashboard) mount(DailyWorkbench, { target: dashboard });
