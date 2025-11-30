export const libraryName="City Library";
export function listBooks(){
    return ["The Great Gatsby", "1984", "To Kill a Mockingbird"];
}
export class Book{
    constructor(title){
        this.title=title;
    }
}