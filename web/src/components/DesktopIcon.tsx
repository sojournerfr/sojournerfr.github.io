type DesktopIconProps = {
    label: string
    icon: string
    disabled?: boolean
}

function DesktopIcon({ label, icon, disabled = false }: DesktopIconProps)
{
    return (
        <button
            disabled={disabled}
            title={disabled ? 'Accès refusé' : undefined}
            className={`w-20 flex flex-col items-center gap-1 text-white text-center text-[11px] ${disabled ? 'cursor-not-allowed' : 'cursor-default'}`}
        >
            <img src={icon} alt="" className="w-8 h-8 [image-rendering:pixelated]" />
            {label}
        </button>
    )
}

export default DesktopIcon