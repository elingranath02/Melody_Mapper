import { useState } from "react";
import {
    APIProvider,
    Map,
    AdvancedMarker,
    Pin,
    InfoWindow
} from "@vis.gl/react-google-maps";
import { PROXY_KEY } from "../googleApiConfig";

export function map(){
    return (<APIProvider apiKey = {PROXY_KEY}>
        <div style={{height: "100vh"}}>
            <Map zoom={9} center={position}></Map>
        </div>
    </APIProvider>);

}