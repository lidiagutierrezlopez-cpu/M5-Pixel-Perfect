import { useEffect, useRef, useState } from "react";

export default function Revelar({ children }) {
    const ref = useRef(null)
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        const observador = new IntersectionObserver (
            ([entrada]) => {
                if(entrada.isIntersecting) {
                    setVisible(true)
                    observador.disconnect()
                }
            }, {rootMargin: '0px 0px -10% 0px' }
        )

        observador.observe(ref.current)

        return () => observador.disconnect()
    }, [])

    return (
        <div ref={ref} className={visible ? "motion-safe:animate-aparecer" : "motion-safe:opacity-0"}>
            {children}
        </div>
    )
}