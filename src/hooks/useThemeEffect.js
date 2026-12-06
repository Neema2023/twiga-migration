import { useEffect } from "react";
import { useSelector } from "react-redux";

export default function useThemeEffect() {
    const theme = useSelector((state) => state.ui.theme);

    useEffect(() => {
        document.documentElement.classList.toggle(
            "dark",
            theme === "dark"
        );

        document.documentElement.style.colorScheme = theme;

        localStorage.setItem("twiga-theme", theme);
    }, [theme]);
}