import React from 'react'

const Section1 = ({getStarMovie,getChange,getSort}) => {
  return (
<div className="section">
        <div>
          <span onClick={() => getStarMovie(8)}>8+star</span>
        </div>
        <div>
          {" "}
          <span onClick={() => getStarMovie(7)}>7+star</span>
        </div>
        <div>
          {" "}
          <span onClick={() => getStarMovie(6)}>6+star</span>
        </div>
        <select onChange={(e)=>getSort(e.target.value)}>
          <option>SorBy</option>
          <option value="release_date">Release Date</option>
          <option value="vote_average">Vote_Average</option>
        </select>
        <select id="" onChange={(e) => getChange(e.target.value)}>
          <option value="asc">Ascending</option>
          <option value="desc">descending</option>
        </select>
      </div>  
)
}

export default Section1