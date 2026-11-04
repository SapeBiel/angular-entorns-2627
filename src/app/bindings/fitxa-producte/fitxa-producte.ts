import { Component,EventEmitter,Input, Output } from '@angular/core';
import { ProducteLab } from '../producte-lab';

@Component({
  selector: 'app-fitxa-producte',
  imports: [],
  templateUrl: './fitxa-producte.html',
  styleUrl: './fitxa-producte.css',
})
export class FitxaProducte {
  //ftixa-producte -> es fill, nomes printara UN producte
//DECLAREM INPUT I OUTPUT 
@Input() producte !: ProducteLab;
@Input() enCarret = false;
@Output() afegir = new EventEmitter<ProducteLab>;
@Output() treure = new EventEmitter<ProducteLab>;

  get teEstoc(): boolean{
    return this.producte.estoc> 0;
  }

    get classesFitxa(): string{
    const classses = ['fitxa'];
    if(this.producte.preu > 500) classses.push('destacat');
    if(this.producte.preu<50) classses.push('oferta');
    if(this.producte.estoc === 0) classses.push ('esgotat');
    return classses.join(' ');
  }

    get imatgeSegura() : string{
    return this.producte.imatgeUrl || 'https://placehold.co/300x180?text=Sense+imatge';
  }

  get urlFitxa () : string{
    return 'https://botiga.cat/producte/${this.producte.id}';
  }

  clicAfegir() : void {
    this.afegir.emit(this.producte);
  }
    clicTreure() : void {
    this.treure.emit(this.producte);
  }

}
