
export interface Tool {
 name:string;
 execute(input:string):Promise<string>;
}
