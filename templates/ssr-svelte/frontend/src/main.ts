import { mount } from 'svelte';
import DensityControls from './DensityControls.svelte';

const target = document.querySelector('#density-enhanced');
const select = document.querySelector<HTMLSelectElement>('#density');
const sample = document.querySelector<HTMLElement>('#density-sample');

if (target && select && sample) {
  mount(DensityControls, { target, props: { select, sample } });
}
