import { useEffect, useState } from 'react'
import marsIcon from '../assets/mars.png'

function TaskBar()
{
    const [now, setNow] = useState(new Date())
    const [startOpen, setStartOpen] = useState(false)

    useEffect(() => {
        const timer = setInterval(() => setNow(new Date()), 1000)
        return () => clearInterval(timer)
    }, [])

    const time = now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })

    return (
        <div className="fixed bottom-0 left-0 right-0 h-7 px-0.5 flex items-center bg-win-surface bevel-top text-[11px]">
            <button
                onClick={() => setStartOpen(!startOpen)}
                className={`h-[22px] px-1.5 flex items-center gap-1 font-bold bg-win-surface active:bevel-pressed ${startOpen ? 'bevel-pressed' : 'bevel-out'}`}
            >
                <img src={marsIcon} alt="" className="w-4 h-4 [image-rendering:pixelated]" />
                Démarrer
            </button>
            <div className="ml-auto h-[22px] px-3 flex items-center bevel-in">
                {time}
            </div>
        </div>
    )
}

export default TaskBar