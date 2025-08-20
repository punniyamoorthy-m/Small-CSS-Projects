class Library{
    constructor(){
        this.book=[]
    }
    addBook(book){
        console.log(book);
        this.book.push(book)   
    }
    getbooks(){
        return this.book
    }

    bookCount(){
       return this.book.length
    }
    
    removeBook(index){
        if(index>=0 && index<this.book.length){
            this.book.splice(index,1)
        }
    }
}