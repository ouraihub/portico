import { mount } from 'svelte';
import AppearanceControls from './AppearanceControls.svelte';
import ComponentGallery from './gallery/ComponentGallery.svelte';
import DensityControls from './DensityControls.svelte';
import DailyWorkbench from './workbench/DailyWorkbench.svelte';

const appearance = document.querySelector('#page-appearance');
if (appearance) mount(AppearanceControls, { target: appearance });

const target = document.querySelector('#density-enhanced');
const select = document.querySelector<HTMLSelectElement>('#density');
const sample = document.querySelector<HTMLElement>('#density-sample');

if (target && select && sample) {
  mount(DensityControls, { target, props: { select, sample } });
}

const gallery = document.querySelector('#component-gallery');
if (gallery) mount(ComponentGallery, { target: gallery });

const dashboard = document.querySelector('#daily-workbench');
const navigation = document.querySelector<HTMLElement>('#dashboard-nav');
if (dashboard && navigation) mount(DailyWorkbench, { target: dashboard, props: { navigation } });
