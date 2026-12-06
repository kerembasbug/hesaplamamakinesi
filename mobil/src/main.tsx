import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./app.css"
import { App } from "./App"
import { guncelVeriyiGetir, sakliVeriyiUygula } from "./veri-yukle"

// Telefon koyu temadaysa sitenin koyu sınıflarını kullan.
const koyu = window.matchMedia("(prefers-color-scheme: dark)")
const temaUygula = () => document.documentElement.classList.toggle("dark", koyu.matches)
temaUygula()
koyu.addEventListener("change", temaUygula)

sakliVeriyiUygula()

createRoot(document.getElementById("kok")!).render(
    <StrictMode>
        <App />
    </StrictMode>
)

void guncelVeriyiGetir(() => (window.location.hash.replace(/^#/, "") || "/") === "/")
