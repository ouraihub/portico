import { mount } from 'svelte';
import DeleteDialog from './DeleteDialog.svelte';

const host = document.getElementById('delete-dialog');
if (host) mount(DeleteDialog, { target: host });
