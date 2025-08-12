//React Router Navigation 

import { Link } from 'react-router-dom'
import ReviewCounter from './ReviewCounter'

export default function Nav(){
    //to read the pending count here;
        
    return (
            <nav>
                <div className="logo.svg">Reviewer</div>
                <div className="links">
                    <Link to="/" className="nav-link">Report</Link>
                    {/* <Link to="/pending" className="nav-link">Pending</Link> */}
                    <Link to="/pending" className="nav-link">Pending <ReviewCounter/></Link>
                    <Link to="/review" className="nav-link">Review</Link>

                </div>
            </nav>
    )
}