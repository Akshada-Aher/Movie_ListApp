import "./App.css";

import Header from "./Component/Header";
import Section1 from "./Component/Section1";
import Movie_Card from "./Component/Movie_Card";
import { useEffect } from "react";
import { useState } from "react";
function App() {
  const [movies, setMovies] = useState([]);
  const [selectMovies, setSelectMovies] = useState([]);
  const [category, setCategory] = useState("popular");
    const [loading,setLoading]=useState(false)
  console.log("movies>>>>>>>>", movies);
  useEffect(() => {
    getMovies(category);
  }, [category]);

  async function getMovies(category) {
    setLoading(true)
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/${category}?api_key=abce70ff9b50d52257bc4a8a8ed3cf41`,
    );

    const data = await response.json();
    console.log("data>>>>>>", data);
    setMovies(data.results);
    setSelectMovies(data.results);
    setLoading(false)
  }

  const getStarMovie = (star) => {
    console.log("star>>>>>>>>>>", star);
    const filteredMovies = movies.filter((movie) => movie.vote_average > star);
    setSelectMovies(filteredMovies);
  };
  const getCategory = (category) => {
    setCategory(category);
  };
  const getChange = (value) => {
    if (value === "asc") {
      const sorted = [...movies].sort((a, b) => a.title.localeCompare(b.title));
      console.log("sorted>>>>>>>>>", sorted);

      setSelectMovies(sorted);
    } else {
      const sorted = [...movies].sort((a, b) => b.title.localeCompare(a.title));
      console.log("sorted>>>>>>>>>", sorted);

      setSelectMovies(sorted);
    }
  };
  const getSort = (value) => {
    if (value === "vote_average") {
      const sorted = [...movies].sort(
        (a, b) => a.vote_average - b.vote_average,
      );
      console.log("sorted>>>>>>>>>", sorted);

      setSelectMovies(sorted);
    } else {
      const sorted = [...movies].sort(
        (a, b) => new Date(a.release_date) - new Date(b.release_date),
      );
      console.log("sorted>>>>>>>>>", sorted);

      setSelectMovies(sorted);
    }
  };

  return (
    <div className="movie_list">
      <div className="logo">MovieManic</div>

      <Header getCategory={getCategory}></Header>
      <hr></hr>

      <Section1
        getStarMovie={getStarMovie}
        getChange={getChange}
        getSort={getSort}
      ></Section1>

      <Movie_Card selectMovies={selectMovies} loading={loading}></Movie_Card>
    </div>
  );
}

export default App;
