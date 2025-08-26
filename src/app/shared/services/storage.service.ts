import { Injectable } from '@angular/core';

const USER_KEY = 'auth-user';

@Injectable({
  providedIn: 'root'
})
export class StorageService {

  constructor(
  ) { }

  clean(): void {
    window.sessionStorage.clear();
  }

  public saveTokenIsLogin(token: string) {
    localStorage.removeItem("sygecsofa_islogin");
    localStorage.setItem("sygecsofa_islogin", 'true');

    localStorage.removeItem("sygecsofa_token");
    localStorage.setItem("sygecsofa_token", token);
  }

  public getIslogin(): string {
    return localStorage.getItem("sygecsofa_islogin")!;
  }

  public getToken(): string {
    return localStorage.getItem("sygecsofa_token")!;
  }

  public saveUser(user: any) {
    localStorage.removeItem("sygecsofa_user");
    localStorage.setItem("sygecsofa_user", JSON.stringify(user));
  }

  public getUser() {
    return JSON.parse(localStorage.getItem("sygecsofa_user")!);
  }

  signeOut() {
    localStorage.clear();
  }

  /*getHostname(): string {
    return this.window.location.hostname;
  }*/

  detectBrowserName() {
    const agent = window.navigator.userAgent.toLowerCase()
    switch (true) {
      case agent.indexOf('edge') > -1:
        return 'edge';
      case agent.indexOf('opr') > -1 && !!(<any>window).opr:
        return 'opera';
      case agent.indexOf('chrome') > -1 && !!(<any>window).chrome:
        return 'chrome';
      case agent.indexOf('trident') > -1:
        return 'ie';
      case agent.indexOf('firefox') > -1:
        return 'firefox';
      case agent.indexOf('safari') > -1:
        return 'safari';
      default:
        return 'other';
    }
  }

  detectBrowserVersion() {
    var userAgent = navigator.userAgent, tem,
      matchTest = userAgent.match(/(opera|chrome|safari|firefox|msie|trident(?=\/))\/?\s*(\d+)/i) || [];

    if (/trident/i.test(matchTest[1])) {
      tem = /\brv[ :]+(\d+)/g.exec(userAgent) || [];
      return 'IE ' + (tem[1] || '');
    }
    if (matchTest[1] === 'Chrome') {
      tem = userAgent.match(/\b(OPR|Edge)\/(\d+)/);
      if (tem != null) return tem.slice(1).join(' ').replace('OPR', 'Opera');
    }
    matchTest = matchTest[2] ? [matchTest[1], matchTest[2]] : [navigator.appName, navigator.appVersion, '-?'];
    if ((tem = userAgent.match(/version\/(\d+)/i)) != null) matchTest.splice(1, 1, tem[1]);
    return matchTest.join(' ');
  }

}
