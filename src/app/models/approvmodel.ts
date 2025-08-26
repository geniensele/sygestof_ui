export class approvismodel{
    idfsseur : number;
    idutil : number;
    idapprov : number;
    numapprov : number;
    dateapprov : Date= new Date();
    montantapprov : number =0;
    cloture : Boolean= false;

    nomfsseur: String="";
    prenomfsseur: String="";
    email: String="";
    telephone: String="";

    idart : number=0;
    libart : String="";
    prixachat : number=0;
    prixvente : number=0;
    qtestock : number= 0;

    qteart: number=0;
    totalachat: number=0;
    
    iddetapprov : number;
}