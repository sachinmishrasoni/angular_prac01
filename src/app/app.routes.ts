import { Routes } from '@angular/router';
import { HomeComponent } from './Pages/home/home.component';
import { ServicesComponent } from './Pages/services/services.component';
import { ContactComponent } from './Pages/contact/contact.component';
import { AboutComponent } from './Pages/about/about.component';
import { PagenotfoundComponent } from './Pages/pagenotfound/pagenotfound.component';

export const routes: Routes = [
    {
        path: "", component: HomeComponent, title: 'Home'
    },
    {
        path: "services", component: ServicesComponent, title: 'Servicesy'
    },
    {
        path: "contact", component: ContactComponent, title: 'Contact'
    },
    {
        path: "about", component: AboutComponent, title: 'About'
    },
    {
        path: "**", component: PagenotfoundComponent, title: 'Page not Found'
    },
];
