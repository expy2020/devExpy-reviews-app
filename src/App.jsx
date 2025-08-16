import { useState } from 'react'
import people from './data.js'
import { AiFillStar, AiOutlineStar,  } from "react-icons/ai";
import { FaChevronLeft, FaChevronRight, FaQuoteRight } from "react-icons/fa";

function App() {
  const [reviews, setReviews] = useState(0)
  const { reviewerName, role, rating, comment, date, image } = people[reviews]

  
const prevReviewer = () => {
  const prev = (reviews - 1 + people.length) % people.length
  setReviews(prev)
}

 const randomReviewer = () => {
  let randomReview = Math.floor(Math.random() * people.length);
  if(randomReview === reviews) {
    randomReview = (reviews + 1) % people.length
  }
  setReviews(randomReview)
 }



  return (
    <>
      <main>
        <div className="title">
          <h2>what are people saying</h2>
          <div className="title-underline"></div>
        </div>
        <article className="review">
          <div className="img-container">
            <img src={image} alt={reviewerName} className="person-img" />
            <span className="quote-icon">
              <FaQuoteRight />
            </span>
          </div>
          <h4 className="author">{reviewerName}</h4>
          <p className="job">{role}</p>
          <div style= {{ color: "orangered" }} className="rating">
            <AiFillStar /> <AiFillStar /> <AiFillStar />
            <AiFillStar /> <AiOutlineStar />
          </div>
          <p className="info">
            Reviewed on: {new Date(date).toLocaleDateString()}
          </p>
          <p className="info">{comment}</p>
          <div className="btn-container">
            <button className="prev-btn" onClick={prevReviewer}>
              <FaChevronLeft />
            </button>
            <button
              className="next-btn"
              onClick={() => setReviews((reviews + 1) % people.length)}
            >
              <FaChevronRight />
            </button>
          </div>
          <button className="btn btn-hipster" onClick={randomReviewer}>
            Review 0' clock
          </button>
        </article>
      </main>
    </>
  );
}

export default App
