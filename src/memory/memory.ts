
export class Memory {
 private store = new Map<string,string>();
 set(k:string,v:string){this.store.set(k,v);}
 get(k:string){return this.store.get(k);}
}
