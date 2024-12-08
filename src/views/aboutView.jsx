import { aboutData } from "../aboutData";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export function AboutView() {
  function personLineUpCB(person) {
    return (
      <div className="mx-12 max-w-96 " key={person.id}>
        <Popover>
          <PopoverTrigger>
            <img
              src={person.imgSource}
              className="mt-4 rounded-full md:h-72 h-auto w-auto mx-auto hover:shadow-lg"
            />
            <p className="text-center md:mt-3 text-4xl mb-20 mx-auto">
              {person.name}
            </p>
          </PopoverTrigger>
          <PopoverContent>
            <div>
              <div className="flex flex-row ml-0">
                {/* GitHub icon */}
                <img
                  src="https://github.githubassets.com/assets/GitHub-Mark-ea2971cee799.png"
                  className="w-7 h-7 mb-2 mx-3"
                ></img>
                <a href={person.git} target="_blank" className="underline">
                  GitHub
                </a>
              </div>
              {/* LinkedIn icon */}
              <div className="flex flex-row ml-0">
                <img
                  src="https://content.linkedin.com/content/dam/me/business/en-us/amp/brand-site/v2/bg/LI-Bug.svg.original.svg"
                  className="w-7 h-7 mx-3"
                ></img>
                <a href={person.linkedIn} target="_blank" className="underline">
                  LinkedIn
                </a>
              </div>
            </div>
          </PopoverContent>
        </Popover>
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
