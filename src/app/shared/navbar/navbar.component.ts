// import { Component, OnInit } from '@angular/core';
// import { Router, RouterModule } from '@angular/router';

// import { CommonModule } from '@angular/common';
// import { AuthService } from '../../services/auth';

// @Component({
//   selector: 'app-navbar',
//   standalone: true,
//   imports: [RouterModule, CommonModule],
//   templateUrl: './navbar.component.html',
//   styleUrls: ['./navbar.component.css'],
// })
// export class NavbarComponent implements OnInit {
//   isuserlogged!: boolean;

//   constructor(private userauth: AuthService, private router: Router) {}

//   ngOnInit(): void {
//     this.isuserlogged = this.userauth.getUserLogged();
//   }

//   get isUserLogged(): boolean {
//     return this.userauth.getUserLogged();
//   }

//   logout(): void {
//     this.userauth.logout();
//     this.isuserlogged = true;
//     this.router.navigateByUrl('/login');
//   }
// }

import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth';
import { LanguageService } from '../../services/language-service';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule, CommonModule, TranslateModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'],
})
export class NavbarComponent implements OnInit {
  isuserlogged!: boolean;
  sidebarOpen = false;
  currentLang = 'en';

  // name
  username: string | null = null;

  constructor(
    private userauth: AuthService,
    private router: Router,
    private languageService: LanguageService,
    private translate: TranslateService
  ) {}

  ngOnInit(): void {
    this.username = this.userauth.getUserName();
    this.isuserlogged = this.userauth.getUserLogged();
    // name

    this.userauth.username$.subscribe((name) => {
      this.username = name;
    });
    this.currentLang = this.languageService.getCurrent();
  }

  get isUserLogged(): boolean {
    return this.userauth.getUserLogged();
  }

  logout(): void {
    this.userauth.logout();
    this.isuserlogged = false;
    this.router.navigateByUrl('/login');
    // name
    this.username = null;
  }

  //menu
  Sidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

  //

  toggleLang() {
    this.languageService.toggle();

    setTimeout(() => (this.currentLang = this.languageService.getCurrent()), 80);
  }
  switchLanguage(lang: string) {
    this.translate.use(lang);
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }

  // switchLanguage(lang: string) {
  //   this.translate.use(lang);
  //   if (lang === 'ar') {
  //     document.body.classList.add('ltr');
  //   } else {
  //     document.body.classList.remove('ltr');
  //   }
  // }
}
