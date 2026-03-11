using {db.books as mybooks} from '../db/booksdatamodel';

service LibrarySRv @(requires: 'authenticated-user') {

    entity BooksSet @(restrict: [
        {
            grant: [
                'READ',
                'WRITE'
            ],
            to   : 'Admin'
        },
        {
            grant: ['READ'],
            to   : 'Kids',
            where: 'booksAgeGroup=$user.booksAgeGroup'
        }
    ])


    as  projection on mybooks.Books;

}


annotate LibrarySRv.BooksSet with @(UI: {
    SelectionFields: [
        title,
        publishedDate
    ],
    LineItem       : [
        {
            $Type: 'UI.DataField',
            Value: ID
        },
        {
            $Type: 'UI.DataField',
            Value: title
        },
        {
            $Type: 'UI.DataField',
            Value: price
        },
        {
            $Type: 'UI.DataField',
            Value: author
        },
        {
            $Type: 'UI.DataField',
            Value: publishedDate
        },
        {
            $Type: 'UI.DataField',
            Value: digitalCopy
        }
    ],
});
