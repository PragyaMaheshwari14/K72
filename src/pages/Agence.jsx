import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import React, { useRef } from "react";

const Agence = () => {
  
  gsap.registerPlugin(ScrollTrigger)

  const imageDivRef = useRef(null)
  const imageRef = useRef(null)
  
  const imageArray = [
    'https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Olivier_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Lawrence_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/HugoJoseph_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/ChantalG_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MyleneS_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/SophieA_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Claire_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Michele_480X640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MEL_480X640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/CAMILLE_480X640_2-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MAXIME_480X640_2-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MEGGIE_480X640_2-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/joel_480X640_3-480x640.jpg',
  ]


  useGSAP(()=> {
    gsap.to(imageDivRef.current,{
      scrollTrigger:{
        trigger: imageDivRef.current,
        start: 'top 32.3%',
        end: 'top -100%',
        scrub:true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        pin:true,
        pinSpacing: true,
        pinReparent: true,
        pinType: 'transform',
        onUpdate: (elem)=>{
          let imageIndex;
          if(elem.progress < 1){
            imageIndex = (Math.floor((elem.progress * imageArray.length)));
          } else{
            imageIndex = imageArray.length-1;
          }
          imageRef.current.src = imageArray[imageIndex];
        },
      },
    } );
  }, []);
  return (
   <div className="parent bg-white text-black">
    <div id = "page1" className="relative py-1">
     <div ref ={imageDivRef} className=" hidden lg:block absolute overflow-hidden lg:h-[20vw] h-[28vw] lg:rounded-3xl rounded-xl lg:w-[15vw] w-[22vw] lg:top-42 top-[12vh] left-1/2 -translate-x-1/2  lg:left-[40vw] ">
      <img ref={imageRef} className="h-full object-cover w-full "src="https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg" alt=""/>
     </div>
     <div className=" relative font-[font2]">
      <div className="lg:mt-[55vh] mt-[30vh]">
        <h1 className="text-[20vw] text-center uppercase leading-[17vw]">Soixan7e <br/>
          Douze
        </h1>
      </div>
      <div className=" lg:pl-[40%] lg:mt-20 mt-4 p-3">
        <p className="lg:text-5xl text-xl leading-snug ">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Notre curiosité nourrit notre
          créativité. On reste humbles et on dit non aux gros egos, même le vôtre. Une marque est vivante. Elle a des valeurs, une personnalité, une
          histoire. Si on oublie ça, on peut faire de bons chiffres à court terme, mais on la tue à long terme. C’est pour ça qu’on s’engage à donner de la 
          perspective, pour bâtir des marques influentes.
        </p>
      </div>
    </div>
   </div>

  
  <div id="page2" className="section2 min-h-screen px-6 md:px-20 font-[font1]">
  {/* Expertise + List */}
  <div className="flex flex-col md:flex-row justify-between items-start mt-10 md:mt-20">
    <p className="text-lg md:text-xl font-semibold md:ml-24 mb-4 md:mb-0">Expertise</p>
    <ul className="space-y-2 text-lg md:text-xl md:mr-[45vw]">
      <li>Stratégie</li>
      <li>Publicité</li>
      <li>Branding</li>
      <li>Design</li>
      <li>Contenu</li>
    </ul>
  </div>

  {/* Bottom 3 columns */}
  <div className="font-[font1] grid grid-cols-1 md:grid-cols-3 gap-10 md:ml-24 mt-10 md:mt-40 text-lg md:text-xl leading-relaxed">
    <p>
      Nos projets_ naissent dans l’humilité, grandissent dans la curiosité et
      vivent grâce à la créativité sous toutes ses formes.
    </p>
    <p>
      Notre création_ bouillonne dans un environnement où le talent a le goût
      d’exploser. Où on se sent libre d’être la meilleure version de soi-même.
    </p>
    <p>
      Notre culture_ c’est l’ouverture aux autres. Point. Tout l’équipage
      participe à bâtir une agence dont on est fiers.
    </p>
  </div>
</div>

    </div>
  );
};

export default Agence;

















