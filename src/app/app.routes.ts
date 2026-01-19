import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Stack } from './pages/stack/stack';
import { Projects } from './pages/projects/projects';
import { Contact } from './pages/contact/contact';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'about', component: About },
  { path: 'stack', component: Stack },
  { path: 'projects', component: Projects },
  { path: 'contact', component: Contact },
];

