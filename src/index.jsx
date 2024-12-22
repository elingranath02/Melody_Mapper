import "./index.css";

import { createRoot } from "react-dom/client";
import App from "./App";
import { model } from "./model";
import { observable } from "mobx";

const reactiveModel = observable(model);

// CONNECT TO FIREBASE

createRoot(document.getElementById("root")).render(
		<App reactiveModel={reactiveModel} />
);
