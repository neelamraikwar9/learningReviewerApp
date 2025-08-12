import useReviewContext from "../contexts/ReviewContext";

export default function Report(){
    //Here we have to consume the context
    //here we are distructuring the object and taking initial items out.
    const { reviewItems } = useReviewContext();
    return (
        <>
            {/*<h1>status {initialItems.length}</h1> // By doing this we check if we get initialItems. */}

            <h1>status</h1>
            <hr/>
            <h2>Pending</h2>
            <p>{reviewItems.filter(entry => !entry.isReviewed).length}</p>
            <hr/>
            <h2>Reviewed</h2>
            <p>{ reviewItems.filter((entry) => entry.isReviewed).length}</p>
        </>
    )

}