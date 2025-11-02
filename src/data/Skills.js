import SkillsTitle from "../components/UI/SkillsTitle";
import c from "../assets/c2.svg";
import cpp from "../assets/cpp.svg";
// import java from "../assets/java.svg";
import python from "../assets/python.svg";
import javascript from "../assets/javascript2.svg";
import html from "../assets/html.svg";
import css from "../assets/css.svg";
import tailwindcss from "../assets/tailwindcss.svg";

import react from "../assets/react.svg";
import node from "../assets/node.svg";
import express from "../assets/express.svg";
import mongodb from "../assets/mongodb.svg";
import next from "../assets/next.svg";
// import springboot from "../assets/springboot2.svg";
import firebase from "../assets/firebase.svg";

import sql from "../assets/sql2.svg";
import git from "../assets/git.svg";
import github from "../assets/github.svg";
// import postgresql from "../assets/postgresql.svg";
import vscode from "../assets/vscode.svg";
import vercel from "../assets/vercel.svg";
import redux from "../assets/redux.svg";


// import jira from "../assets/jira2.svg";
// import confluence from "../assets/confluence.svg";
import postman from "../assets/postman.svg";
// import selenium from "../assets/selenium.svg";

import SkillIcon from "../components/UI/SkillIcon";

export default function SkillsContent() {
  return (
    <>
      <div className="h-[18rem]">
        <SkillsTitle title="Tech Stack" />
        {/*tech stack*/}
        <div className="flex flex-col">
          <div className="flex flex-row items-center justify-between">
            <SkillIcon icon={c} title="C" />
            <SkillIcon icon={cpp} title="C++" />
            {/* <SkillIcon icon={java} title="Java" /> */}
            <SkillIcon icon={python} title="Python" />
            <SkillIcon icon={javascript} title="Javascript" />
            <SkillIcon icon={html} title="HTML" />
            <SkillIcon icon={css} title="CSS" />
            <SkillIcon icon={tailwindcss} title="TailwindCSS" />

          </div>
          <div className="flex flex-row items-center justify-between mb-6">
            <SkillIcon icon={react} title="ReactJS" />
            <SkillIcon icon={node} title="NodeJS" />
            <SkillIcon icon={express} title="ExpressJS" />
            <SkillIcon icon={mongodb} title="MongoDB" />
            <SkillIcon icon={next} title="NextJS" />
            {/* <SkillIcon icon={springboot} title="Springboot" /> */}
            <SkillIcon icon={firebase} title="Firebase" />

            <SkillIcon icon={sql} title="SQL" />
          </div>
        </div>
        <SkillsTitle title="Dev Tools" />
        <div className="flex flex-row items-center justify-between mb-4">
          <SkillIcon icon={git} title="Git" />
          <SkillIcon icon={github} title="Github" />
          <SkillIcon icon={vercel} title="Vercel" />
          <SkillIcon icon={redux} title="Redux" />


          {/* <SkillIcon icon={postgresql} title="PostgreSQL" /> */}
          <SkillIcon icon={vscode} title="VS Code" />
          <SkillIcon icon={postman} title="Postman" />
          {/* <SkillIcon icon={jira} title="Jira" /> */}
          {/* <SkillIcon icon={confluence} title="Confluence" /> */}
          {/* <SkillIcon icon={selenium} title="Selenium" /> */}

        </div>
      </div>
    </>
  );
}
