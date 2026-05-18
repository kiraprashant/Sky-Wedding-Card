import React from "react";
import CelebrationList from "./CelebrationList";

const Celebration = () => {

    const data = [
        {
            Day:"Day One",
            Title:" Haldi Ceremony",
            Icon:"",
            Description:"A morning filled with golden hues and laughter as we prepare for the journey ahead.",
            Time:"10:00 AM • MORNING SUNRISE"
        },
        {
            Day:"Day Two",
            Title:"Sangeet Night",
            Icon:"",
            Description:"  An evening of rhythmic beats and celestial dances under the open sky.",
            Time:"07:00 PM • STARLIGHT BALLROOM"
        },
        {
            Day:"THE BIG DAY",
            Title:"Union",
            Icon:"",
            Description:"Join us as we unite our souls at the stroke of twilight.",
            Time:"05:30 PM • MOONLIGHT DECK"
        }
    ]

  return (
    <section class="mt-section-margin px-container-padding">
          <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-[600px] h-screen bg-black/20 z-[1]" />
      <h4 class="font-headline-md text-headline-md text-on-surface mb-6 text-center text-white">
        The Celebration
      </h4>
      <div className="relative z-10">
       {
        data.map((elem,i) =>  <CelebrationList  key={i} data = {elem}/>)
       }
       </div>
      
    </section>
  );
};

export default Celebration;
