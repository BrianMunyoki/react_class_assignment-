import React from "react",
import Book from "book"
function BookList(){
   const  books=[
  "Things fall apart",
  "kidagaa Kimemuozea",
  "mstahiki meya",
  "Caucasian Chalk Circle",
  "Foreign to familiar",
  "Facing Mount Kenya",
  "The river between",
  "Damu Nyeusi",
  "Weep Not Child",
  "My Life In Crime"]
      return(
        <ul>
            {books.map((book,index)=>{
                <book key={index} title={book} />
            })}
        </ul>
    )
  }

  export default BookList;
