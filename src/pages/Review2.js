
import useReviewContext from "../contexts/ReviewContext"




export default function Review(){

    const { reviewItems, toggleReviewItem } = useReviewContext();
    return(
        <div>
    <h1>to review</h1>
    <p>{reviewItems.filter(rI => rI.isReviewed).length}</p>
    {/* <ul>{reviewItems.map(reviewItems => <li onClick={() => console.log("clicked", reviewItems)}>{reviewItems.url}</li>)}</ul> */}
    <ul>{reviewItems.map((reviewItem) => (<li style={{textDecoration: reviewItem.isReviewed ? "line-through" : "none",}}  onClick= {() => toggleReviewItem(reviewItem.url)}>{reviewItem.url}</li>))}</ul>
    </div>

    )
}




 