import React from "react";
import glowing from "../assets/glowing-star.png";
const Movie_Card = ({ selectMovies,loading}) => {
  //{instead of {selectMovies} we accept it in props and use as a props.selectMovies}
  return (
    <main className="main_list">
      {loading ? (
        <h1>Loading...</h1>
      ) : (
        selectMovies.map((movie) => (
          <section className="card_list" key={movie.id}>
            <img
              src={`https://image.tmdb.org/t/p/w780${movie.backdrop_path}`}
              className="img"
              alt={movie.title}
            />
            <div className="overlay">
              <h2>{movie.title}</h2>
              <div style={{ display: "inline" }}>
                <img style={{ width: 20, height: 20 }} src={glowing} alt="" />
                <span style={{ width: 10, height: 10 }}>
                  {movie.vote_average}
                </span>
              </div>
              <p>{movie.release_date}</p>
              <p>{movie.overview}</p>
            </div>
          </section>
        ))
      )}
    </main>
  );
};

export default Movie_Card;
