let book = {
    title: "The Alchemist",
    author: "Paulo Coelho",
    rating: 4.5,

    describe() {
        console.log(`Book by an author named as ${this.author}`);
    }
};

book.rating = 4.8;
console.log(book);
book.describe();
