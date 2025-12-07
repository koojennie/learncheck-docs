import { useEffect, useState } from "react";


const useDarkMode = () => {
    const [dark, setDark] = useState(localStorage.getItem('darkMode') === "true");
    

    useEffect(() => {
        if(dark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('darkMode', dark);
    }, [dark]);

    return [dark, setDark];
}

export default useDarkMode;