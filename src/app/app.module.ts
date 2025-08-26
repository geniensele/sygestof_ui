import {NgModule} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {HttpClientModule} from '@angular/common/http';
import {BrowserModule} from '@angular/platform-browser';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {DatePipe, HashLocationStrategy, LocationStrategy} from '@angular/common';
import {AppRoutingModule} from './app-routing.module';

// PrimeNG Components for demos
import {AccordionModule} from 'primeng/accordion';
import {AutoCompleteModule} from 'primeng/autocomplete';
import {AvatarModule} from 'primeng/avatar';
import {AvatarGroupModule} from 'primeng/avatargroup';
import {BadgeModule} from 'primeng/badge';
import {BreadcrumbModule} from 'primeng/breadcrumb';
import {ButtonModule} from 'primeng/button';
import {CalendarModule} from 'primeng/calendar';
import {CardModule} from 'primeng/card';
import {CarouselModule} from 'primeng/carousel';
import {CascadeSelectModule} from 'primeng/cascadeselect';
import {ChartModule} from 'primeng/chart';
import {CheckboxModule} from 'primeng/checkbox';
import {ChipModule} from 'primeng/chip';
import {ChipsModule} from 'primeng/chips';
import {CodeHighlighterModule} from 'primeng/codehighlighter';
import {ConfirmDialogModule} from 'primeng/confirmdialog';
import {ConfirmPopupModule} from 'primeng/confirmpopup';
import {ColorPickerModule} from 'primeng/colorpicker';
import {ContextMenuModule} from 'primeng/contextmenu';
import {DataViewModule} from 'primeng/dataview';
import {DialogModule} from 'primeng/dialog';
import {DividerModule} from 'primeng/divider';
import {DropdownModule} from 'primeng/dropdown';
import {FieldsetModule} from 'primeng/fieldset';
import {FileUploadModule} from 'primeng/fileupload';
import {GalleriaModule} from 'primeng/galleria';
import {ImageModule} from 'primeng/image';
import {InplaceModule} from 'primeng/inplace';
import {InputNumberModule} from 'primeng/inputnumber';
import {InputMaskModule} from 'primeng/inputmask';
import {InputSwitchModule} from 'primeng/inputswitch';
import {InputTextModule} from 'primeng/inputtext';
import {InputTextareaModule} from 'primeng/inputtextarea';
import {KnobModule} from 'primeng/knob';
import {LightboxModule} from 'primeng/lightbox';
import {ListboxModule} from 'primeng/listbox';
import {MegaMenuModule} from 'primeng/megamenu';
import {MenuModule} from 'primeng/menu';
import {MenubarModule} from 'primeng/menubar';
import {MessagesModule} from 'primeng/messages';
import {MessageModule} from 'primeng/message';
import {MultiSelectModule} from 'primeng/multiselect';
import {OrderListModule} from 'primeng/orderlist';
import {OrganizationChartModule} from 'primeng/organizationchart';
import {OverlayPanelModule} from 'primeng/overlaypanel';
import {PaginatorModule} from 'primeng/paginator';
import {PanelModule} from 'primeng/panel';
import {PanelMenuModule} from 'primeng/panelmenu';
import {PasswordModule} from 'primeng/password';
import {PickListModule} from 'primeng/picklist';
import {ProgressBarModule} from 'primeng/progressbar';
import {RadioButtonModule} from 'primeng/radiobutton';
import {RatingModule} from 'primeng/rating';
import {RippleModule} from 'primeng/ripple';
import {ScrollPanelModule} from 'primeng/scrollpanel';
import {ScrollTopModule} from 'primeng/scrolltop';
import {SelectButtonModule} from 'primeng/selectbutton';
import {SidebarModule} from 'primeng/sidebar';
import {SkeletonModule} from 'primeng/skeleton';
import {SlideMenuModule} from 'primeng/slidemenu';
import {SliderModule} from 'primeng/slider';
import {SplitButtonModule} from 'primeng/splitbutton';
import {SplitterModule} from 'primeng/splitter';
import {StepsModule} from 'primeng/steps';
import {TabMenuModule} from 'primeng/tabmenu';
import {TableModule} from 'primeng/table';
import {TabViewModule} from 'primeng/tabview';
import {TagModule} from 'primeng/tag';
import {TerminalModule} from 'primeng/terminal';
import {TieredMenuModule} from 'primeng/tieredmenu';
import {TimelineModule} from 'primeng/timeline';
import {ToastModule} from 'primeng/toast';
import {ToggleButtonModule} from 'primeng/togglebutton';
import {ToolbarModule} from 'primeng/toolbar';
import {TooltipModule} from 'primeng/tooltip';
import {TreeModule} from 'primeng/tree';
import {TreeTableModule} from 'primeng/treetable';
import {VirtualScrollerModule} from 'primeng/virtualscroller';
import {FullCalendarModule} from '@fullcalendar/angular';

// Application Components
import {AppCodeModule} from './blocks/app-code/app.code.component';
import {AppComponent} from './app.component';
import {AppMainComponent} from './app.main.component';
import {AppMenuComponent} from './app.menu.component';
import {AppMenuitemComponent} from './app.menuitem.component';
import {AppBreadcrumbComponent} from './app.breadcrumb.component';
import {AppConfigComponent} from './app.config.component';
import {AppTopBarComponent} from './app.topbar.component';
import {AppFooterComponent} from './app.footer.component';
import {AppCrudComponent} from './pages/app.crud.component';
import {AppCalendarComponent} from './pages/app.calendar.component';
import {AppTimelineDemoComponent} from './pages/app.timelinedemo.component';
import {AppInvoiceComponent} from './pages/app.invoice.component';
import {AppHelpComponent} from './pages/app.help.component';
import {AppNotfoundComponent} from './pages/app.notfound.component';
import {AppErrorComponent} from './pages/app.error.component';
import {AppAccessdeniedComponent} from './pages/app.accessdenied.component';
import {AppLoginComponent} from './pages/app.login.component';

// Demo pages
import {DashboardComponent} from './demo/view/dashboard.component';
import {FormLayoutDemoComponent} from './demo/view/formlayoutdemo.component';
import {FloatLabelDemoComponent} from './demo/view/floatlabeldemo.component';
import {InvalidStateDemoComponent} from './demo/view/invalidstatedemo.component';
import {InputDemoComponent} from './demo/view/inputdemo.component';
import {ButtonDemoComponent} from './demo/view/buttondemo.component';
import {TableDemoComponent} from './demo/view/tabledemo.component';
import {ListDemoComponent} from './demo/view/listdemo.component';
import {TreeDemoComponent} from './demo/view/treedemo.component';
import {PanelsDemoComponent} from './demo/view/panelsdemo.component';
import {OverlaysDemoComponent} from './demo/view/overlaysdemo.component';
import {MenusComponent} from './demo/view/menus/menus.component';
import {MediaDemoComponent} from './demo/view/mediademo.component';
import {MessagesDemoComponent} from './demo/view/messagesdemo.component';
import {MiscDemoComponent} from './demo/view/miscdemo.component';
import {EmptyDemoComponent} from './demo/view/emptydemo.component';
import {ChartsDemoComponent} from './demo/view/chartsdemo.component';
import {FileDemoComponent} from './demo/view/filedemo.component';
import {DocumentationComponent} from './demo/view/documentation.component';
import {BlocksComponent} from './blocks/blocks/blocks.component';
import {BlockViewer} from './blocks/blockviewer/blockviewer.component';

// Demo services
import {CountryService} from './demo/service/countryservice';
import {CustomerService} from './demo/service/customerservice';
import {EventService} from './demo/service/eventservice';
import {IconService} from './demo/service/iconservice';
import {NodeService} from './demo/service/nodeservice';
import {PhotoService} from './demo/service/photoservice';
import {ProductService} from './demo/service/productservice';
import {BreadcrumbService} from './app.breadcrumb.service';
import {MenuService} from './app.menu.service';
import { SearchSouscriptComponent } from './ass-transport/search-souscript/search-souscript.component';
import { ListSouscriptComponent } from './ass-transport/list-souscript/list-souscript.component';
import { DetailsSouscriptComponent } from './ass-transport/details-souscript/details-souscript.component';
import { AssTransEnCoursComponent } from './ass-transport/ass-trans-en-cours/ass-trans-en-cours.component';
import { ListHistotransComponent } from './ass-transport/list-histotrans/list-histotrans.component';
import { AddSouscriptComponent } from './ass-transport/add-souscript/add-souscript.component';
import { AddBienTransComponent } from './ass-transport/add-bien-trans/add-bien-trans.component';
import { LoginGuard } from './shared/guard/login.guard';
import { httpInterceptorProviders } from './shared/interceptors/auth.interceptor';
import { SearchSouscriptAutoComponent } from './ass-automobile/search-souscript-auto/search-souscript-auto/search-souscript-auto.component';
import { ListSouscriptAutoComponent } from './ass-automobile/list-souscript-auto/list-souscript-auto/list-souscript-auto.component';
import { DetailsSouscriptAutoComponent } from './ass-automobile/details-souscript-auto/details-souscript-auto.component';
import { AddBienAutoComponent } from './ass-automobile/add-bien-auto/add-bien-auto.component';
import { ListPersonnesComponent } from './assurees/list-personnes/list-personnes.component';
import { ModifPersonneComponent } from './assurees/modif-personne/modif-personne.component';
import { DetailsAssureesComponent } from './assurees/details-assurees/details-assurees.component';
import { EditBienTransComponent } from './ass-transport/edit-bien-trans/edit-bien-trans.component';
import { NgxExtendedPdfViewerModule } from 'ngx-extended-pdf-viewer';
import { MessageService } from 'primeng/api';
import { AddapprovisionComponent } from './components/parametre/approvisionement/addapprovision/addapprovision.component';
import { ListapprovisionComponent } from './components/parametre/approvisionement/listapprovision/listapprovision.component';
import { EditapprovisionComponent } from './components/parametre/approvisionement/editapprovision/editapprovision.component';
import { ListdetapprovComponent } from './components/parametre/detailapprovisionment/listdetapprov/listdetapprov.component';
import { EditdetapprovComponent } from './components/parametre/detailapprovisionment/editdetapprov/editdetapprov.component';
import { AdddetapprovComponent } from './components/parametre/detailapprovisionment/adddetapprov/adddetapprov.component';
import { ListarticlesComponent } from './components/parametre/articles/listarticles/listarticles.component';
import { AddarticlesComponent } from './components/parametre/articles/addarticles/addarticles.component';
import { EditarticlesComponent } from './components/parametre/articles/editarticles/editarticles.component';
import { AddfournisseurComponent } from './components/parametre/fournisseurs/addfournisseur/addfournisseur.component';
import { EditfournisseurComponent } from './components/parametre/fournisseurs/editfournisseur/editfournisseur.component';
import { ListfournisseurComponent } from './components/parametre/fournisseurs/listfournisseur/listfournisseur.component';
import { DialogService } from 'primeng/dynamicdialog';
import { AddauthentificatComponent } from './components/parametre/authentification/addauthentificat/addauthentificat.component';
import { EditauthentificatComponent } from './components/parametre/authentification/editauthentificat/editauthentificat.component';
import { ListauthentificatComponent } from './components/parametre/authentification/listauthentificat/listauthentificat.component';
import { ListcategorieComponent } from './components/parametre/categorie/listcategorie/listcategorie.component';
import { EditcategorieComponent } from './components/parametre/categorie/editcategorie/editcategorie.component';
import { AddcategorieComponent } from './components/parametre/categorie/addcategorie/addcategorie.component';
import { AddclientComponent } from './components/parametre/clients/addclient/addclient.component';
import { EditclientComponent } from './components/parametre/clients/editclient/editclient.component';
import { ListclientComponent } from './components/parametre/clients/listclient/listclient.component';
import { EditdetfactureComponent } from './components/parametre/detailfacture/editdetfacture/editdetfacture.component';
import { AdddetfactureComponent } from './components/parametre/detailfacture/adddetfacture/adddetfacture.component';
import { ListdetfactureComponent } from './components/parametre/detailfacture/listdetfacture/listdetfacture.component';
import { AddfactureComponent } from './components/parametre/facture/addfacture/addfacture.component';
import { EditfactureComponent } from './components/parametre/facture/editfacture/editfacture.component';
import { ListfactureComponent } from './components/parametre/facture/listfacture/listfacture.component';
import { AddmenuroleComponent } from './components/parametre/menu_role/addmenurole/addmenurole.component';
import { EditmenuroleComponent } from './components/parametre/menu_role/editmenurole/editmenurole.component';
import { ListmenuroleComponent } from './components/parametre/menu_role/listmenurole/listmenurole.component';
import { AddmenuComponent } from './components/parametre/menus/addmenu/addmenu.component';
import { EditmenuComponent } from './components/parametre/menus/editmenu/editmenu.component';
import { ListmenuComponent } from './components/parametre/menus/listmenu/listmenu.component';
import { AddroleComponent } from './components/parametre/roles/addrole/addrole.component';
import { EditroleComponent } from './components/parametre/roles/editrole/editrole.component';
import { ListroleComponent } from './components/parametre/roles/listrole/listrole.component';
import { ListutilisateurComponent } from './components/parametre/utilisateur/listutilisateur/listutilisateur.component';
import { AddutilisateurComponent } from './components/parametre/utilisateur/addutilisateur/addutilisateur.component';
import { EditutilisateurComponent } from './components/parametre/utilisateur/editutilisateur/editutilisateur.component';
import { ChoixfsseurComponent } from './components/parametre/approvisionement/choix_fsseur/choixfsseur/choixfsseur.component';
import { LoginComponent } from './pages/login/login.component';

@NgModule({
    imports: [
        BrowserModule,
        AppRoutingModule,
        HttpClientModule,
        BrowserAnimationsModule,
        AccordionModule,
        AutoCompleteModule,
        AvatarModule,
        AvatarGroupModule,
        BadgeModule,
        BreadcrumbModule,
        ButtonModule,
        CalendarModule,
        CardModule,
        CarouselModule,
        CascadeSelectModule,
        ChartModule,
        CheckboxModule,
        ChipModule,
        ChipsModule,
        CodeHighlighterModule,
        ConfirmDialogModule,
        ConfirmPopupModule,
        ColorPickerModule,
        ContextMenuModule,
        DataViewModule,
        DialogModule,
        DividerModule,
        DropdownModule,
        FieldsetModule,
        FileUploadModule,
        GalleriaModule,
        ImageModule,
        InplaceModule,
        InputNumberModule,
        InputMaskModule,
        InputSwitchModule,
        InputTextModule,
        InputTextareaModule,
        KnobModule,
        LightboxModule,
        ListboxModule,
        FullCalendarModule,
        MegaMenuModule,
        MenuModule,
        MenubarModule,
        MessageModule,
        MessagesModule,
        MultiSelectModule,
        OrderListModule,
        OrganizationChartModule,
        OverlayPanelModule,
        PaginatorModule,
        PanelModule,
        PanelMenuModule,
        PasswordModule,
        PickListModule,
        ProgressBarModule,
        RadioButtonModule,
        RatingModule,
        RippleModule,
        ScrollPanelModule,
        ScrollTopModule,
        SelectButtonModule,
        SidebarModule,
        SkeletonModule,
        SlideMenuModule,
        SliderModule,
        SplitButtonModule,
        SplitterModule,
        StepsModule,
        TableModule,
        TabMenuModule,
        TabViewModule,
        TagModule,
        TerminalModule,
        TimelineModule,
        TieredMenuModule,
        ToastModule,
        ToggleButtonModule,
        ToolbarModule,
        TooltipModule,
        TreeModule,
        TreeTableModule,
        VirtualScrollerModule,
        AppCodeModule,
        ReactiveFormsModule,
        FormsModule,
        NgxExtendedPdfViewerModule
    ],
    declarations: [
        AppComponent,
        AppMainComponent,
        AppMenuComponent,
        AppMenuitemComponent,
        AppTopBarComponent,
        AppFooterComponent,
        AppConfigComponent,
        AppBreadcrumbComponent,
        DashboardComponent,
        FormLayoutDemoComponent,
        FloatLabelDemoComponent,
        InvalidStateDemoComponent,
        InputDemoComponent,
        ButtonDemoComponent,
        TableDemoComponent,
        ListDemoComponent,
        TreeDemoComponent,
        PanelsDemoComponent,
        OverlaysDemoComponent,
        MenusComponent,
        MediaDemoComponent,
        MessagesDemoComponent,
        MiscDemoComponent,
        ChartsDemoComponent,
        EmptyDemoComponent,
        FileDemoComponent,
        DocumentationComponent,
        AppCrudComponent,
        AppCalendarComponent,
        AppLoginComponent,
        AppInvoiceComponent,
        AppHelpComponent,
        AppNotfoundComponent,
        AppErrorComponent,
        AppTimelineDemoComponent,
        AppAccessdeniedComponent,
        BlocksComponent,
        BlockViewer,
        SearchSouscriptComponent,
        ListSouscriptComponent,
        DetailsSouscriptComponent,
        AssTransEnCoursComponent,
        ListHistotransComponent,
        AddSouscriptComponent,
        AddBienTransComponent,
        SearchSouscriptAutoComponent,
        ListSouscriptAutoComponent,
        DetailsSouscriptAutoComponent,
        AddBienAutoComponent,
        ListPersonnesComponent,
        ModifPersonneComponent,
        DetailsAssureesComponent,
        EditBienTransComponent,
        AddapprovisionComponent,
        ListapprovisionComponent,
        EditapprovisionComponent,
        ListdetapprovComponent,
        EditdetapprovComponent,
        AdddetapprovComponent,
        ListarticlesComponent,
        AddarticlesComponent,
        EditarticlesComponent,
        AddfournisseurComponent,
        EditfournisseurComponent,
        ListfournisseurComponent,
        AddauthentificatComponent,
        EditauthentificatComponent,
        ListauthentificatComponent,
        ListcategorieComponent,
        EditcategorieComponent,
        AddcategorieComponent,
        AddclientComponent,
        EditclientComponent,
        ListclientComponent,
        EditdetfactureComponent,
        AdddetfactureComponent,
        ListdetfactureComponent,
        AddfactureComponent,
        EditfactureComponent,
        ListfactureComponent,
        AddmenuroleComponent,
        EditmenuroleComponent,
        ListmenuroleComponent,
        AddmenuComponent,
        EditmenuComponent,
        ListmenuComponent,
        AddroleComponent,
        EditroleComponent,
        ListroleComponent,
        ListutilisateurComponent,
        AddutilisateurComponent,
        EditutilisateurComponent,
        ChoixfsseurComponent,
        LoginComponent
    ],
    providers: [
        {provide: LocationStrategy, useClass: HashLocationStrategy},
        CountryService, CustomerService, EventService, IconService, NodeService,
        PhotoService, ProductService, MenuService, BreadcrumbService,
        httpInterceptorProviders, LoginGuard, DatePipe,MessageService, DialogService
    ],
    bootstrap: [AppComponent]
})
export class AppModule { }
