import { Component } from '@angular/core';
import { ProducteLab, PRODUCTES_LAB } from '../producte-lab';
@Component({
  selector: 'app-botiga',
  imports: [],
  templateUrl: './botiga.html',
  styleUrl: './botiga.css',
})
export class Botiga {
title='Botiga de bindings';
productes : ProducteLab[] = PRODUCTES_LAB;
modeCompacte = false;
carret:number[] = [];
cerca = '';

//Creea un metode per mostrar el que hi ha al carrret

  teEstoc(p:ProducteLab): boolean{
    return p.estoc> 0;
  }

  classesFitxa(p: ProducteLab): string{
    const classses = ['fitxa'];
    if(p.preu > 500) classses.push('destacat');
    if(p.preu<50) classses.push('oferta');
    if(p.estoc === 0) classses.push ('esgotat');
    return classses.join(' ');
  }
  imatgeSegura(p: ProducteLab) : string{
    return p.imatgeUrl || 'https://placehold.co/300x180?text=Sense+imatge';
  }

  urlFitxa (p:ProducteLab) : string{
    return 'https://botiga.cat/producte/${p.id}';
  }

  afegir(p: ProducteLab) : void{
    if(this.teEstoc(p)&& !this.alCarret(p)){
      this.carret.push(p.id);
    }
  }


  mostrarcarret(p : ProducteLab):boolean {
    for(let l=0;l <this.carret.length;l++){
          if(p.id == this.carret[l]){
            return true;
          }
        }
        return false;
  }

    alCarret(p:ProducteLab) : boolean{
      return this.carret.includes(p.id);
    }

    treure(p: ProducteLab) : void{
      this.carret = this.carret.filter(id => id !== p.id)
    }
    get totalCarret(): number{
      return this.productes
      .filter(p => this.alCarret(p))//Es queda amab els productes que hi ha al carret
      .reduce((total,p)=> total + p.preu,0);// reduce suma els seus preus començant per 0
    }

    onCerca(event: Event) : void{
      this.cerca = (event.target as HTMLInputElement).value;
    }


    get productesvisibles() : ProducteLab []{
      const text = this.cerca.trim().toLowerCase()
      return this.productes.filter(p => p.nom.toLowerCase().includes(text))
    }
}

