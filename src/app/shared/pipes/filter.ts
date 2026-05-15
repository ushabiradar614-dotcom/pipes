import { Pipe, PipeTransform } from "@angular/core";
import { Iplayers } from "../model/players";
import { r3JitTypeSourceSpan } from "@angular/compiler";

@Pipe({
    name : 'filterPlayer'
})
export class FilterPipe implements PipeTransform{
transform(value: Iplayers [], searchValue? : string) : Iplayers [] {
    if(searchValue){
    let filterdArr = value.filter(p =>{
return p.team.toLowerCase().includes(searchValue .toLowerCase())
 })
    return  filterdArr
}
return value
}
}