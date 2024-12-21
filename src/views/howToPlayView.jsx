import * as React from "react";

import { Card, CardContent, CardFooter, CardTitle } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export function HowToPlayView({ howToPlayData }) {
  return (
    <div className="bg-[#226A81] h-screen py-12">
      <h2 className="text-center text-[75px] text-white baloo-2">How To Play</h2>
      <Carousel className="md:py-6 py-16">
        <CarouselContent>
          {howToPlayData.map(cardLineUpCB)}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );

  function cardLineUpCB(step) {
    return (
      <CarouselItem key={step.id} className="sm:basis-1/2 md:basis-1/2 lg:basis-1/3 ">
        <div className="p-1">
          <Card className="bg-[#86B8C7] opacity-90">
            <CardTitle className="flex md:w-56 w-44 aspect-[4/3] mx-auto">
              <img
                src={step.img}
                className="object-contain rounded"
              ></img>
            </CardTitle>
            <CardContent className="text-2xl text-white">
              <span>{step.description}</span>
            </CardContent>
            <CardFooter className="text-2xl md:text-base font-bold text-white">
              {step.title}
            </CardFooter>
          </Card>
        </div>
      </CarouselItem>
    );
  }
}
