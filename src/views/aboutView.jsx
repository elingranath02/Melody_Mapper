import { aboutData } from "../aboutData";

export function AboutView() {
  function personLineUpCB(person) {
    function goToProfileACB(evt){
      return console.log(person.name)
      
    }
    return (
      <div className="mx-12" key={person.id}>
        <img src={person.imgSource} className="rounded-full h-52" onClick={goToProfileACB}/>
        <p className="text-center mt-3" onClick={goToProfileACB}>{person.name}</p>
      </div>
    );
  }


  return (
    <div>
      <h2 className="text-center text-[85px]">About us</h2>
      <div className="px-11 text-center">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
        velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
        occaecat cupidatat non proident, sunt in culpa qui officia deserunt
        mollit anim id est laborum.
      </div>
      <div className="flex justify-center mt-14">{aboutData.map(personLineUpCB)}</div>
    </div>
  );
}

{
  /*
<div className="flex items-center justify-center mt-14">
  <div>
    <img
      src="https://upload.wikimedia.org/wikipedia/commons/a/af/Basic_square.svg"
      className="rounded-full h-52"
    />
    <p className="text-center mt-3">Simon Carlsson</p>
  </div>
  <div className="mx-6">
    <img
      src="https://upload.wikimedia.org/wikipedia/commons/a/af/Basic_square.svg"
      className="rounded-full h-52 mx-6"
    />
    <p className="text-center mt-3">Elin Granath</p>
  </div>
  <div>
    <img
      src="https://upload.wikimedia.org/wikipedia/commons/a/af/Basic_square.svg"
      className="rounded-full h-52 mx-6"
    />
    <p className="text-center mt-3">Flora Lindberg</p>
  </div>
  <div>
    <img
      src="https://upload.wikimedia.org/wikipedia/commons/a/af/Basic_square.svg"
      className="rounded-full h-52"
    />
    <p className="text-center mt-3">Emma Lindblom</p>
  </div>
</div>
*/
}
