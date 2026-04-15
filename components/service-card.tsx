import { ReactNode } from "react"

interface ServiceCardProps {
  title: string
  description: string
  color: string
  textColor: string
  icon?: ReactNode
}

export function ServiceCard({
  title,
  description,
  color,
  textColor,
  icon,
}: ServiceCardProps) {
  return (
    <div
      className={`${color} ${textColor} p-6 sm:p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 flex flex-col justify-between min-h-48 sm:min-h-56 group overflow-hidden relative`}
    >
      {/* Background accent */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-10 bg-white transition-opacity duration-300"></div>

      <div className="relative z-10 space-y-4">
        {/* Icon placeholder */}
        {icon ? (
          <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
            {icon}
          </div>
        ) : (
          <div className="w-12 h-12 bg-white/20 rounded-lg"></div>
        )}

        {/* Title */}
        <h3 className="text-lg sm:text-xl font-bold leading-tight">{title}</h3>

        {/* Description */}
        <p className="text-sm sm:text-base opacity-95 leading-relaxed">{description}</p>
      </div>

      {/* Hover effect line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/30 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
    </div>
  )
}
