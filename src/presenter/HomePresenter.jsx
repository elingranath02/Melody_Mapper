import { HomeView } from "../views/homeView.jsx";
import { observer } from "mobx-react-lite";
import { useNavigate } from "react-router-dom";

const HomePresenter = observer(function HomePresenterRender({ model }) {
  const navigate = useNavigate();

  return <HomeView onStartGame={navToGameModesACB} />;

  function navToGameModesACB(gameMode) {
    localStorage.setItem("gameMode", gameMode);
    model.gameLogic.clearGame();
    return navigate("/loginandstart");
  }
});

export default HomePresenter;
