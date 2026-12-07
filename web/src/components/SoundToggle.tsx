import { useRef, useState } from 'react'
import ambience from '../assets/office-ambience.mp3'
import soundOnIcon from '../assets/sound-on.png'
import soundOffIcon from '../assets/sound-off.png'

function SoundToggle()
{
    const audioRef = useRef<HTMLAudioElement>(null)
    const [playing, setPlaying] = useState(false)

    function toggle() {
        const audio = audioRef.current
        if (!audio) return

        if (playing) {
            audio.pause()
        } else {
            audio.volume = 0.4
            void audio.play()
        }
        setPlaying(!playing)
    }

    return (
        <>
            <audio ref={audioRef} src={ambience} loop />
            <button
                onClick={toggle}
                aria-label={playing ? 'Couper le son' : 'Activer le son'}
                className="fixed top-2 right-2 w-8 h-8 flex items-center justify-center cursor-default"
            >
                <img
                    src={playing ? soundOnIcon : soundOffIcon}
                    alt=""
                    className="w-6 h-6 [image-rendering:pixelated]"
                />
            </button>
        </>
    )
}

export default SoundToggle