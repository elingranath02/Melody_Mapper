import { aboutData } from "@/aboutData";
import { AboutView } from "../views/aboutView";

//test


function AboutPresenter() {
  return <AboutView aboutData={aboutData} />;
}

export default AboutPresenter;
