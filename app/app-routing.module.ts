import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { HomeComponent } from './components/home/home.component';
import { DevelopersComponent } from './components/developers/developers.component';
import { BrokersComponent } from './components/brokers/brokers.component';
import { MediaComponent } from './components/media/media.component';
import { OurWorkComponent } from './components/our-work/our-work.component';
import { ResourcesComponent } from './components/resources/resources.component';
import { EnquireNowComponent } from './components/enquire-now/enquire-now.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'for-developers', component: DevelopersComponent },
  { path: 'for-brokers', component: BrokersComponent },
  { path: 'our-work', component: OurWorkComponent },
  { path: 'resources', component: ResourcesComponent },
  { path: 'media', component: MediaComponent },
  { path: 'enquire-now', component: EnquireNowComponent },
  { path: '**', redirectTo: '' } // fallback
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
