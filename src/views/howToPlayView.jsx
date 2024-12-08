import * as React from "react"

import { Card, CardContent, CardFooter, CardTitle } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { howToPlayData } from "@/howToPlayData"



export function HowToPlayView() {
  return (
    <Carousel className="w-auto md:mx-40 md:my-40 h-auto mx-16 my-16">
      <CarouselContent className="-ml-1">
        {Array.from(howToPlayData).map((howToPlayData, index) => (
          <CarouselItem key={index} className="pl-1 md:basis-1/2 lg:basis-1/3">
            <div className="p-1">
              <Card>
                <CardTitle><img src={howToPlayData.img} className="mx-auto my-10 md:w-36 md:h-36 w-44 h-44 rounded-full">
                
                </img>
                </CardTitle>
                <CardContent className="text-2xl md:text-base">
                  <span>{howToPlayData.description}</span>
                </CardContent>
                <CardFooter className="text-2xl md:text-base">{howToPlayData.title}</CardFooter>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  )
}
