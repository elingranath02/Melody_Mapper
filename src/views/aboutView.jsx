import { aboutData } from "../aboutData";

export function AboutView() {
  function personLineUpCB(person) {
    function goToProfileACB(evt) {
      return console.log(person.name);
    }
    return (
      <div className="mx-12 max-w-96 w-full" key={person.id}>
        <img
          src={person.imgSource}
          className="mt-4 rounded-full md:h-72 size-fit mx-auto"
          onClick={goToProfileACB}
        />
        <p
          className="text-center md:mt-3 text-4xl mb-20 mx-auto"
          onClick={goToProfileACB}
        >
          {person.name}
        </p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-center text-[85px]">About us</h2>
      <div className="md:px-11 mx-4 text-center text-2xl">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
        velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
        occaecat cupidatat non proident, sunt in culpa qui officia deserunt
        mollit anim id est laborum.
      </div>
      <div className="flex justify-center md:mt-14 flex-col md:flex-row md:flex-wrap items-center">
        {aboutData.map(personLineUpCB)}
      </div>
    </div>
  );
}
