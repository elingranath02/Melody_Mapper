import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export function AboutView({ aboutData }) {
  return (
    <div className="bg-[#226A81] min-h-screen">
      <h2 className="text-center text-[75px] text-white baloo-2">About us</h2>
      <div className="md:px-11 mx-4 text-center text-2xl text-white">
        Melody Mapper has been created as a project in the course "Interaction
        Programming and the Dynamic Web, DH2642" at KTH Royal Institute of
        Technology. All four members study the second year of Degree programme
        in Computer Engineering.
      </div>
      <div className="flex justify-center md:mt-14 flex-col md:flex-row md:flex-wrap items-center text-white">
        {aboutData.map(personLineUpCB)}
      </div>
    </div>
  );

  function personLineUpCB(person) {
    return (
      <div className="mx-12 max-w-96" key={person.id}>
        <Popover>
          <PopoverTrigger>
            <img
              src={person.imgSource}
              className="mt-4 rounded-full object-cover object-top md:h-72 h-72 w-72 mx-auto hover:scale-110 bg-white"
            />
            <p className="text-center mt-3 text-4xl mb-20 mx-auto">
              {person.name}
            </p>
          </PopoverTrigger>
          <PopoverContent className="bg-white">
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
              {person.linkedIn && (
                <div className="flex flex-row ml-0">
                  <img
                    src="https://content.linkedin.com/content/dam/me/business/en-us/amp/brand-site/v2/bg/LI-Bug.svg.original.svg"
                    className="w-7 h-7 mx-3"
                  ></img>
                  <a
                    href={person.linkedIn}
                    target="_blank"
                    className="underline"
                  >
                    LinkedIn
                  </a>
                </div>
              )}
            </div>
          </PopoverContent>
        </Popover>
      </div>
    );
  }
}
