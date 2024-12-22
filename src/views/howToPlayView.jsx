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
    <div className="bg-[#226A81] h-screen py-8 flex flex-col">
      <h2 className="text-center text-[75px] text-white baloo-2">
        How To Play
      </h2>

      <Carousel className="py-8 mx-16 md:mx-52">
        <CarouselContent>{howToPlayData.map(cardLineUpCB)}</CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );

  function cardLineUpCB(step) {
    return (
      <CarouselItem key={step.id} className="md:basis-1/3">
        <Card className="bg-[#86B8C7] opacity-90">
          <CardTitle className="items-center justify-center w-[200px] md:w-[230px] mt-10 mx-auto">
            <img src={step.img} className="rounded" />
          </CardTitle>
          <CardContent className="text-2xl text-white mt-10">
            <span>{step.description}</span>
          </CardContent>
        </Card>
      </CarouselItem>
    );
  }
}
