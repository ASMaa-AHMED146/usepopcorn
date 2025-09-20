import React, { useEffect, useRef } from 'react'
import { useState } from 'react';
import { CiCirclePlus } from "react-icons/ci";
import { CiCircleMinus } from "react-icons/ci";
import './App.css';
import useMovies from './useMovies';
import StarRating from "./StarRating"
import useLocalStorage from './useLocalStorage';
import useKey from './useKey';


const tempMovieData = [
  {
    imdbID: "tt1375666",
    Title: "Inception",
    Year: "2010",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",
  },
  {
    imdbID: "tt0133093",
    Title: "The Matrix",
    Year: "1999",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg",
  },
  {
    imdbID: "tt6751668",
    Title: "Parasite",
    Year: "2019",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY5LWE0ZDYtZTI3MjcwN2Q5NTVkXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_SX300.jpg",
  },
];

const tempWatchedData = [
  {
    imdbID: "tt1375666",
    Title: "Inception",
    Year: "2010",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",
    runtime: 148,
    imdbRating: 8.8,
    userRating: 10,
  },
  {
    imdbID: "tt0088763",
    Title: "Back to the Future",
    Year: "1985",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BZmU0M2Y1OGUtZjIxNi00ZjBkLTg1MjgtOWIyNThiZWIwYjRiXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg",
    runtime: 116,
    imdbRating: 8.5,
    userRating: 9,
  },
];

const average=(arr)=>arr.reduce((res,cur,i,arr)=> res+cur / arr.length,0);

const KEY = "f84fc31d";


function App() {


  const [query,setquery]=useState('');
  const [selectedId,setselectedId]=useState(null);
  const {movies,isLoading,error}=useMovies(query)

  const [watched,setwatched]=useLocalStorage([],'watched')

  function handleSelectedId(id)
  {
    
    setselectedId((selectedId)=>selectedId ==id ? null :id)
  }
  function Closemovie()
  {
    setselectedId((selectedId)=>null)
  }
  function AddwatchedList(movie)
  {
    setwatched((watched)=>[...watched,movie])
  }
  function handleDeletewatched(id)
  {
    setwatched((watched)=>watched.filter((el)=>el.imdbID != id))
  }


  return (
    <>
    {/* <select name="" id="" onChange={}></select> */}
        <NavBar>
          <Search query={query} setquery={setquery}/>
          <NumResults movies={movies}/>
        </NavBar>

        <Main>
          <Box>
            {isLoading&&<Loading/>}
            {error && <ErrorMessage message={error}/>}
            {!isLoading && !error && <MovieList movies={movies} handleSelectedId={handleSelectedId}/>}
          </Box>
          <Box>
            {selectedId ? (<MovieDetails watched={watched} selectedId={selectedId} Closemovie={Closemovie} AddwatchedList={AddwatchedList} />):
              (<>
              <WatchedSummary watched={watched}/>
              <WatchedMovieList watched={watched} handleDeletewatched={handleDeletewatched}/>
              </>)
            }
          </Box>
        </Main>
    </>
  )
}

function MovieDetails({watched, selectedId, Closemovie, AddwatchedList})
{
  const [userRating,setuserRating]=useState('');
  const [isloadind,setisloading]=useState(false);
  const [movie,setmovie]=useState({});
  const iswatched=watched.map((movie)=>(movie.imdbID)).includes(selectedId);
  const watchedRating=watched.find((movie)=>movie.imdbID===selectedId)?.userRating;
  const refrating=useRef(0);

  const {
    Title: title,
    Year: year,
    Poster: poster,
    Runtime: runtime,
    imdbRating,
    Plot: plot,
    Released: released,
    Actors: actors,
    Director: director,
    Genre: genre,

  }=movie;

  function Addmovie()
  {
    const newmaovie={
    imdbID: selectedId,
      Title:title,
      Year:year,
      Poster:poster,
      imdbRating:Number(imdbRating),
      runtime:Number(runtime.split(' ').at(0)),
      userRating, 
      refrating
    }
    
    AddwatchedList(newmaovie);
    Closemovie();
  }
  useEffect(()=>{
    if(userRating)
    {
      refrating.current=refrating.current+1;
    }
  },[userRating])
  console.log(userRating);

  useKey('Escape',Closemovie)
  
  // useEffect(()=>{
  //   function callback(e){
  //     if(e.code=== 'Escape'){
  //       Closemovie()
  //     }
  //   }
  //   document.addEventListener('keydown',callback);
  //   return ()=>{
  //     document.removeEventListener('keydown',callback)
  //   }
  // },[Closemovie])

  useEffect(()=>{
    async function getmoviedetails() {
      setisloading(true);
      const res=await fetch(`http://www.omdbapi.com/?apikey=${KEY}&i=${selectedId}`);
      const data=await res.json();
      setmovie(data);
      setisloading(false)
    }
    getmoviedetails();
  },[selectedId])
  
  useEffect(()=>{
    if(!title) return;
    document.title=`movie | ${title}`;
    return ()=>{
      document.title='usePopcorn';
    }
  },[title])

   return(
    <>  
      <div>
        {isloadind?<Loading/>:(
          <>
            <header>
            <button className="btn-back bg-white rounded-[100%] text-[25px] font-bold " onClick={Closemovie}>
              &larr;
            </button>
            <div className='flex my-[20px] bg-gray-400 text-white'>
              <img src={poster} alt={`Poster of ${movie} movie`} className='w-[80px] h-[150px]'/>
            <div className="details-overview flex justify-between items-center">
              <h2>{title
              }</h2>
              <p>
                {released} &bull; {runtime}
              </p>
              <p>{genre}</p>
              <p>
                <span>⭐️</span>
                {imdbRating} IMDb rating
              </p>
            </div>
            </div>
          </header>
                    <section className='text-white'>
            <div className="rating text-white">
              {!iswatched ? (
                <>
                  <div className='m-auto'>
                    <StarRating
                    maxRating={10}
                    size={24}
                    onSetRating={setuserRating}
                  />
                  </div>
                  {userRating > 0 && (
                    <div className='m-auto w-full text-center'>
                      <button className="btn-add w-[150px] text-center border-[1px] bg-blue-950 py-[5px] text-white border-white rounded-[10px]" onClick={Addmovie}>
                      + Add to list
                    </button>
                    </div>
                  )}
                </>
              ) : (
                <p>
                  You rated with movie {watchedRating} <span>⭐️</span>
                </p>
              )}
            </div>
            <p>
              <em>{plot}</em>
            </p>
            <p>Starring {actors}</p>
            <p>Directed by {director}</p>
          </section>
          </>
        )}
      </div>
    </>
   )
}


function Loading()
{
  return(<>
  <p className='text-center text-white text-[30px] pt-[70px]'>Loading...</p>
  </>)
}

function ErrorMessage({message})
{
  return(<>
  <p className='text-rose-400 text-[30px] text-center pt-[70px]'>
     <span>⛔️</span> {message}
  </p>
  </>)
}

function NavBar({children})
{
  return (
    <>
      <nav className='bg-blue-950 text-white p-[20px] flex justify-between items-center'>
        <Logo/>
        {children}
      </nav>
    </>
  )
}

function Search({query,setquery})
{
    const InputEl=useRef(null);
    useKey('Enter',function(){
      if(  document.activeElement===InputEl.current ) return;
      InputEl.current.focus();
       setquery('')
    })
    
  // useEffect(()=>{
  //    function Callback(e)
  //     {
  //       if(  document.activeElement===InputEl.current ) return;
  //       if(e.code === 'Enter') {
  //         console.log('hallo');
  //         InputEl.current.focus();
  //         setquery('')
  //       }
  //     }
  //     document.addEventListener('keydown',Callback);
  //     return ()=>{
  //       document.removeEventListener('keydown',Callback)
  //     }
   
  // },[])

  return(
    <>
      <input ref={InputEl} type="text" value={query} onChange={(e)=>setquery((query)=>e.target.value)} placeholder='Search....' className=' w-[300px]   [::placeholder]:text-red-400'/>
    </>
  )
}


function Logo()
{
  return(
    <>
      <div className='flex items-center'>
        <span className='text-[30px]'>🍿</span>
        <h1 className='text-[24px]'>usePopcorn</h1>
      </div>
    </>
  )
}

function NumResults({movies})
{
  return(
    <>
      <p className='text-[20px]'>
        Found <strong className='text-red-500'>{movies.length}</strong> results
      </p> 
    </>
  )
}

function Main({children})
{
  return(
    <>
      <div className='p-[20px] flex gap-[20px]'>
        {children}
      </div>
    </>
  )
}

function Box({children})
{
  const [open,setopen]=useState(true)
  return(
    <>
      <div className='relative w-[50%] bg-gray-500 h-[80vh] rounded-[10px]'>
        <button className='absolute right-[20px] text-[30px] rounded-[100%] h-[50px] text-white cursor-pointer' onClick={()=>setopen((open)=>!open)}>
          {open?<CiCircleMinus/>:<CiCirclePlus/>} 
        </button>
        {
          open && children
        }
      </div>
    </>
  )
}

function MovieList({movies,handleSelectedId})
{
  return(
    <>
       <ul className='p-[20px] overflow-y-scroll h-[80vh]'>
              {
         movies.map((movie)=>(
            <Movie movie={movie} handleSelectedId={handleSelectedId} key={movie.imdbID}/>
        ))
              }
       </ul>
    </>
  )
}

function Movie({movie,handleSelectedId})
{
  return(
    <>
        <li className='flex gap-[20px] mb-[20px] bg-gray-400 text-white cursor-pointer' onClick={()=>handleSelectedId(movie.imdbID)}>
          <img src={movie.Poster} className='h-[150px]'/>
          <div className='flex flex-col gap-[20px]'>
            <h3>{movie.Title}</h3>
            <div >
              <p>
                <span>🗓</span>
                <span>{movie.Year}</span>
              </p>
            </div>
          </div>
        </li>
    </>
  )
}

function WatchedSummary({watched})
{
  
  const avgImdbRating=average(watched.map((movie)=>movie.imdbRating))
  const avgUserRating = average(watched.map((movie) => movie.userRating));
  const avgRuntime = average(watched.map((movie) => movie.runtime));
  return(
    <>
      <div className='text-white text-[24px] shadow-2xl p-[20px] bg-gray-600 mb-[20px] rounded-[10px]'>
        <h2>Movies you Watched</h2>
        <div className='flex justify-between pt-[20px]'>
          <p>
          <span>#️⃣</span>
          <span>{watched.length} movies</span>
        </p>
        <p>
          <span>⭐️</span>
          <span>{avgImdbRating.toFixed(2)}</span>
        </p>
        <p>
          <span>🌟</span>
          <span>{avgUserRating.toFixed(2)}</span>
        </p>
        <p>
          <span>⏳</span>
          <span>{avgRuntime.toFixed(2)} min</span>
        </p>
        </div>
      </div>
    </>
  )
}
function WatchedMovieList({watched,handleDeletewatched})
{

  return(
    <>
      <ul className='overflow-y-scroll h-[59vh]'>
        {watched.map((movie)=>(
            <WarchedMovie movie={movie} key={movie.imdbID} handleDeletewatched={handleDeletewatched}/>
        ))}
      </ul>
    </>
  )
}

function WarchedMovie({movie,handleDeletewatched})
{
return(
  <>
    <li className=' flex mb-[20px] bg-gray-400 text-white cursor-pointer '>
      <img className='h-[150px]' src={movie.Poster} alt={`${movie.Title} poster`} />
      <div className='flex  text-[24px]  flex-1 gap-[20px] pt-[20px] '>
        <h3 className=''>{movie.Title}</h3>
        <div className='flex justify-between  flex-1'>
          <p>
            <span>⭐️</span>
            <span>{movie.imdbRating}</span>
          </p>
          <p>
            <span>🌟</span>
            <span>{movie.userRating}</span>
          </p>
          <p>
            <span>⏳</span>
            <span>{movie.runtime} min</span>
          </p>
        </div>
        <button className='text-rose-500 text-[32px] cursor-pointer self-start pr-[30px] font-[500]' onClick={()=>handleDeletewatched(movie.imdbID)}>
        x
      </button>
      </div>
      
    </li>
  </>
)
}

export default App;