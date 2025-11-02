import PageTitle from "../components/UI/PageTitle";
import ProjectsContent from "../data/Projects";


export default function ProjectsPage() {
  return (
    <div className="px-20 pt-16 flex flex-col">
      <PageTitle title="Projects" />
      <ProjectsContent />
      {/* <div className="flex flex-row justify-end mt-[20rem]">
              <NavLink to="/contacts" end>
                <Button buttonText="Contact me" />
              </NavLink>
            </div> */}
    </div>
  );
}
