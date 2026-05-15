import { Component } from '@angular/core';
import { cricketers } from './shared/const/players';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title =
   '  Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis error vel ipsa perferendis non aspernatur, magni at quibusdam similique debitis modi? Reprehenderit natus nam debitis. Nobis accusamus adipisci dolores tenetur?';

course ={
  title: "Angular Developer",
  students :"123456789",
  rating: 4.5,
  price:199,
  releaseDate: new Date(2025,1,26)
}

playersArr = cricketers;
searchValue !: string;
onPlayerSearch( eve : Event){
this.searchValue =(eve.target as HTMLInputElement).value
}





}
