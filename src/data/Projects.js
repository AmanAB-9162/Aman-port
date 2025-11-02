import project1 from "../assets/project1.png";
import project2 from "../assets/project2.png";
import project3 from "../assets/project3.png";

import project5 from "../assets/project5.png";
import project6 from "../assets/project6.png";
import project7 from "../assets/project7.png";


// import project4Box from "../assets/project4Box.png";
import ProjectCard from "../components/UI/ProjectCard";
export default function ProjectsContent() {
  return (
    <div className="h-[18rem]">
      <div className="flex flex-col">
        <div className="flex flex-row">
          <ProjectCard
            // title="Health-Node"
            description="Health-Node :- A cloud-based healthcare platform offering real-time appointments, secure interactions, and seamless payments."
            
            techstack="React JS,Node JS,Express JS,MongoDB,Cloudinary,Razorpay API,WebSockets,JWT"
            imgSrc={project5}
            liveUrl="https://health-node.vercel.app/"
            codeUrl="https://github.com/AmanAB-9162/Health-Node"
          />

          <ProjectCard
            // title="Distributed-Downloading-System"
            description="Distributed-Downloading-System :- A distributed downloader using HTTP Range and OS-level sync for faster, reliable file downloads."
            techstack="HTML,CSS,Javascript,React JS,Firebase"
            imgSrc={project1}
            liveUrl="https://smart-downloader.vercel.app/"
            codeUrl="https://github.com/AmanAB-9162/Distributng-downloading-system"
          />
         
        </div>
         
        

        <div className="flex flex-row">
          <ProjectCard
            // title="Smart-Finder"
            description="Smart-Finder :- A smart document finder that searches keywords across files and directories with fast, accurate results."
            techstack="HTML,CSS,Javascript,React JS,Firebase"
            imgSrc={project2}
            liveUrl="https://smart-document-locator.vercel.app/"
            codeUrl="https://github.com/AmanAB-9162/Smart-Finder"
          />
           { <ProjectCard
            // title="Constitution-Adventures"
            description="Constitution-Adventures :- An interactive platform that gamifies the Indian Constitution through fun, AI-powered games to make learning governance, rights, and duties engaging."
            techstack="React, Next.js, Tailwind CSS,Lucide React"
            imgSrc={project6}
            liveUrl="https://constitution-adventures-sih-oplp.vercel.app/"
            codeUrl="https://github.com/AmanAB-9162/Constitution-Adventures-SIH"
          /> }
           </div>
          <div className="flex flex-row">
          <ProjectCard
            // title="Drum-Kit"
            description="Drum-Kit :- A playful web-based drum kit that triggers sounds on clicks and keypresses."
            techstack="HTML, CSS,Javascript"
            imgSrc={project3}
            liveUrl="https://adorable-pudding-c790c5.netlify.app/"
            codeUrl="https://github.com/AmanAB-9162/Drum-Sound-Kit"
          />
          <ProjectCard
            // title="Comment-Basic"
            description="Martial-Arts-Simulator :- An interactive simulator that lets users perform and visualize martial art moves using keypress animations."
            techstack="HTML,CSS,Javascript"
            imgSrc={project7}
            liveUrl="https://celebrated-duckanoo-35629e.netlify.app/"
            codeUrl="https://github.com/AmanAB-9162/Martial-Arts-Simulator"
          />

        {/* <ProjectCard
            title="Comment-Basic"
            description="Comment add website "
            techstack="HTML,CSS,Javascript,React JS"
            imgSrc={project4}
            liveUrl="https://social-media-basic.vercel.app/"
            codeUrl="https://github.com/AmanAB-9162/Social-Media-Basic"
          /> */}

        {/* <ProjectCard
            title="ReachInBox"
            description="MreachBox"
            techstack="React JS,Tailwind CSS,Next Js"
            imgSrc={project4Box}
            liveUrl="https://v0-react-js-tau.vercel.app/"
            codeUrl="https://github.com/AmanAB-9162/ReachInBox"
          /> */}
         
      </div>
    </div>
     </div>
    
  );
}
