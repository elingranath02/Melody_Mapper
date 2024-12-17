import { howToPlayData } from "@/howToPlayData";
import { HowToPlayView } from "../views/howToPlayView";

function HowToPlayPresenter() {
	return <HowToPlayView howToPlayData={howToPlayData}/>;
}

export default HowToPlayPresenter;
