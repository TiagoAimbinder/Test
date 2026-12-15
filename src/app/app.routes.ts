import { Routes } from '@angular/router';
import { langGuard } from './core/guards/lang.guard';

/** Páginas de cada idioma: misma estructura bajo /es y /en */
const PAGES: Routes = [
    { path: '', loadComponent: () => import('./modules/selector/selector.component').then(m => m.SelectorComponent) },
    { path: 's1', loadComponent: () => import('./modules/s1/s1.component').then(m => m.S1Component) },
];

export const routes: Routes = [

    /**
    * ============= Spanish version =============
    */
    { path: 'es', canActivate: [langGuard], children: PAGES },

    /**
    * ============= English version =============
    */
    { path: 'en', canActivate: [langGuard], children: PAGES },


    { path: '', redirectTo: 'es', pathMatch: 'full' },
    { path: '**', redirectTo: 'es', pathMatch: 'full' },
];
