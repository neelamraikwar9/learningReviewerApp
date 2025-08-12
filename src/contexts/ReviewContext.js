// We will create a contaxt first.

import  { createContext, useContext } from "react";  //We have to import this.
import { useState } from 'react';

const ReviewContext = createContext();

//From here we need to create a provider for this.
//There are two ways to create a provider. first will do then refector it.

//creating a custom hook here for createContext...

const useReviewContext = () => useContext(ReviewContext);

export default useReviewContext


const initialReviewItems = [{
  url: "https://github.com/repo1",
  isReviewed: false, 
},
{
  url: "https://github.com/repo2",
  isReviewed: false, 
},
{
  url: "https://github.com/repo3",
  isReviewed: false, 
}
];

export function ReviewProvider( { children }){

  const [ reviewItems, setReviewItems ] = useState(initialReviewItems);

  function toggleReviewItem(selectedUrl){
    const updatedReviewItems = reviewItems.map(reviewItem => {
      if(reviewItem.url != selectedUrl){
        return reviewItem
      }
      return {
        ...reviewItem, 
        isReviewed: !reviewItem.isReviewed
      }
    });

    setReviewItems(updatedReviewItems);
  }

  return (
  <ReviewContext.Provider value={{ reviewItems, toggleReviewItem }} >
   {children}
    </ReviewContext.Provider>
  )
  
}



