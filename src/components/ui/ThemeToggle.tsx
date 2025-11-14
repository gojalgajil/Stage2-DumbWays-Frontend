import { useEffect, useState } from "react";
import { Button } from "./button";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
    const [darkMode, setDarkMode] = useState(
        () => localStorage.getItem("theme") === "dark"
    );

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
        } else {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
        }
    }, [darkMode]);

    return (
        <Button
  variant="outline"
  className="bg-gray-200 dark:bg-gray-700"
  onClick={() => setDarkMode(!darkMode)}
>
  {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
</Button>
    );
}
