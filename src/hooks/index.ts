import { useEffect, useRef } from "react";

export function useOutsideClick<T extends HTMLElement>(callback: () => void) {
    const ref = useRef<T>(null);

    useEffect(() => {
        const clickOutside = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) // if where we are clicking is somewhere outside place that ref reference to
            {
                callback();
            }
        }

        document.addEventListener("mousedown", clickOutside);

        return () => {
            document.removeEventListener("mousedown", clickOutside);
        }
    }, [callback]);

    return ref;
}