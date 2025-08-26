export class articlemodel{
    
    idart : number;
    idutil : number;
    libart : String="";
    prixachat : number;
    prixvente : number;
    datecreation : Date = new Date();
    qtestock : number;
    idcat : number ;
    etat : boolean = true;

    libellecat : String = "";

}