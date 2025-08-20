
const formEl=document.querySelector('form')

const lib=new Library()

formEl.addEventListener('submit',(e)=>{
    e.preventDefault()

    const bookTitleEl=document.getElementById('bookTitle').value.trim()
    const bookAuhtorEl=document.getElementById('bookAuthor').value.trim()

    if(bookTitleEl && bookAuhtorEl){
        const addedBook=new Book(bookTitleEl,bookAuhtorEl)
        
        // add book to library class

        lib.addBook(addedBook)

        renderLibrary()

        // remove existing info from input

        document.getElementById('bookTitle').value=''
        document.getElementById('bookAuthor').value=''

    
    }
    
})

function markBookAsRead(index){
    lib.getbooks()[index].markAsRead()
    renderLibrary()
}

function removeBook(index){
    lib.removeBook(index)
    renderLibrary()
}

function renderLibrary(){

    const renderLibEl=document.querySelector('ul#renderedLibrary')

    const bookcountEl=document.querySelector('#bookcount')

    bookcountEl.textContent=lib.bookCount()

    // resetting previousvalues
    renderLibEl.innerHTML=''

    lib.getbooks().forEach((book,index) => {
        renderLibEl.innerHTML+=`
        <li class="p-3 bg-orange-100 rounded flex justify-between">
                    <div class="${book.isRead() ? 'line-through' : ''}">
                        ${book.title} by ${book.author}
                    </div>
                    <div class="${book.isRead() ? 'line-through' : ''}">
                        <button class="px-2 py-1 bg-green-500 text-sm text-white rounded" onclick="markBookAsRead(${index})">Mark as Read</button>
                        <button class="px-2 py-1 bg-red-500 text-sm text-white rounded" onclick="removeBook(${index})">Remove</button>
                    </div>
                    
            </li>
        `
    });
    

}