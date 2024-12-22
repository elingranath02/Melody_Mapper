import "./index.css";
import { createRoot } from "react-dom/client";
import App from "./App";
import { model } from "./model";
import { observable, reaction } from "mobx";

const reactiveModel = observable(model);

reactiveModel.firebase.connectToFirebase(reaction);

createRoot(document.getElementById("root")).render(
		<App reactiveModel={reactiveModel} />
);
