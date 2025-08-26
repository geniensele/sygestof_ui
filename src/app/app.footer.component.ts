import { Component } from '@angular/core';

@Component({
    selector: 'app-footer',
    template: `
        <div class="layout-footer">
            <div class="grid">
                <div class="col">
                    <img src="assets/images/sygestof.png" alt="" style="width: 200px;height: 100px;" />
                    <div class="layout-footer-appname"><b>Meilleurs outils pour la gestion des stocks et facturation</b></div>
                </div>
                <div class="col">
                    <span><b>All Rights Reserved</b></span>
                </div>
            </div>
        </div>`
})
export class AppFooterComponent {

}
