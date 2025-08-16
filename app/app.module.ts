import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { HomeComponent } from './components/home/home.component';
import { DevelopersComponent } from './components/developers/developers.component';
import { BrokersComponent } from './components/brokers/brokers.component';
import { OurWorkComponent } from './components/our-work/our-work.component';
import { ResourcesComponent } from './components/resources/resources.component';
import { MediaComponent } from './components/media/media.component';
import { EnquireNowComponent } from './components/enquire-now/enquire-now.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    HomeComponent,
    DevelopersComponent,
    BrokersComponent,
    OurWorkComponent,
    ResourcesComponent,
    MediaComponent,
    EnquireNowComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
