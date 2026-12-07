import TaskBar from './TaskBar.tsx'
import DesktopIcon from './DesktopIcon.tsx'
import SoundToggle from './SoundToggle.tsx'

import computerIcon from '../assets/computer.png'
import folderIcon from '../assets/folder.png'
import cvIcon from '../assets/cv.png'
import contactIcon from '../assets/contact.png'
import mineIcon from '../assets/mine.png'
import roverIcon from '../assets/rover.png'
import binIcon from '../assets/bin.png'

const apps = [
    { id: 'computer', label: 'Poste de travail', icon: computerIcon, disabled: true },
    { id: 'portfolio', label: 'Portfolio', icon: folderIcon },
    { id: 'cv', label: 'Mon CV', icon: cvIcon },
    { id: 'contact', label: 'Contacts', icon: contactIcon },
    { id: 'minesweeper', label: 'Démineur', icon: mineIcon },
    { id: 'mission', label: 'Mission Sojourner', icon: roverIcon },
    { id: 'bin', label: 'Corbeille', icon: binIcon, disabled: true },
]

function Desktop()
{
    return (
        <div className="h-dvh overflow-hidden bg-win-desktop">
            <div className="flex flex-col flex-wrap content-start gap-4 p-3 h-full pb-7">
                {apps.map((app) => (
                    <DesktopIcon key={app.id} label={app.label} icon={app.icon} disabled={app.disabled} />
                ))}
            </div>
            <SoundToggle />
            <TaskBar />
        </div>
    )
}

export default Desktop
