
//import { NavLink } from "react-router-dom";
import { useNavigate } from 'react-router-dom';


export function HomeView({ spotifyModel, onStartGame}) {
  const navigate = useNavigate();

  return (
    <div>
      <img
        className="h-full w-full opacity-50 object-cover"
        src="https://upload.wikimedia.org/wikipedia/commons/f/f2/Large_World_Map_bright.jpg"
      />
      <div className="absolute inset-0 flex-col mt-20">
        <h2 className="text-center text-[65px] md:text-[100px]">Melody Mapper</h2>
        <div className="flex justify-center items-center">
          <button onClick={playButtonPressedACB} className="px-3 py-1 border border-black rounded-3xl text-4xl">Play Now{waitForCurrentId(spotifyModel.isActive)
            }
          </button>
        </div>
      </div>
    </div>
  );

  function playButtonPressedACB(){
    console.log("start game");
    //waitForCurrentId(props.spotifyModel.isActive);
    return onStartGame()
  }

  function waitForCurrentId(active){
    if(active){
      console.log("active", active);
      navigate('/game');
      //return <NavLink to="/game">Hellooo</NavLink>
    }
  }
}
