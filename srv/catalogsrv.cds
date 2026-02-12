using {db.books as mybooks} from '../db/booksdatamodel';

service LibrarySRv {

    entity BooksSet as projection on mybooks.Books;

}