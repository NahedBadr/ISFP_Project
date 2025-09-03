import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  available = ['en', 'ar'];
  default = 'en';

  constructor(private translate: TranslateService) {
    this.translate.addLangs(this.available);
    this.translate.setDefaultLang(this.default);

    const saved = localStorage.getItem('app_lang') || this.default;
    this.setLanguage(saved);
  }

  setLanguage(lang: string) {
    if (!this.available.includes(lang)) lang = this.default;
    this.translate.use(lang);
    localStorage.setItem('app_lang', lang);

    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('dir', dir);
    document.documentElement.setAttribute('lang', lang);

    document.body.classList.toggle('rtl', dir === 'rtl');
    document.body.classList.toggle('ltr', dir === 'ltr');
  }

  toggle() {
    const cur = this.getCurrent();
    this.setLanguage(cur === 'ar' ? 'en' : 'ar');
  }

  getCurrent(): string {
    return this.translate.currentLang || localStorage.getItem('app_lang') || this.default;
  }
}
