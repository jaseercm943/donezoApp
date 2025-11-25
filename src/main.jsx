import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import ContextAPI from './ContextAPI.jsx'
import { Theme } from "@radix-ui/themes";
import "./i18n.js";


createRoot(document.getElementById("root")).render(
    <StrictMode>
        <ContextAPI>
            <BrowserRouter>
            <Theme>
               <App />
            </Theme>
               
            </BrowserRouter>
        </ContextAPI>
    </StrictMode>
);
