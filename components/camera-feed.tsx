"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Video, VideoOff } from "lucide-react"
import { useEffect, useRef } from "react"

interface CameraFeedProps {
  streamUrl?: string
  isConnected?: boolean
}

export function CameraFeed({ streamUrl, isConnected = false }: CameraFeedProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (videoRef.current && isConnected && streamUrl) {
      // Verifica se é HLS (.m3u8)
      if (streamUrl.includes('.m3u8')) {
        // Para HLS, usa a tag video nativa
        videoRef.current.src = streamUrl
      } else if (streamUrl.includes('.mjpg') || streamUrl.includes('/video')) {
        // Para MJPEG
        videoRef.current.src = streamUrl
      } else if (streamUrl.match(/\.(jpg|jpeg|png|gif)$/i)) {
        // Para imagens estáticas, usa img em vez de video
        return
      } else {
        videoRef.current.src = streamUrl
      }
      videoRef.current.play().catch(err => console.log("[v0] Erro ao reproduzir vídeo:", err))
    }
  }, [streamUrl, isConnected])

  return (
    <Card className="flex flex-col h-full">
      <CardHeader className="p-3 flex-shrink-0">
        <CardTitle className="text-sm font-medium flex items-center gap-2">
          {isConnected ? (
            <Video className="h-4 w-4 text-green-500" />
          ) : (
            <VideoOff className="h-4 w-4 text-muted-foreground" />
          )}
          Câmera da Estação
        </CardTitle>
      </CardHeader>
      <CardContent className="p-3 flex-1 overflow-hidden">
        <div className="relative w-full h-full bg-secondary rounded-lg overflow-hidden flex items-center justify-center">
          {isConnected && streamUrl ? (
            streamUrl.match(/\.(jpg|jpeg|png|gif)$/i) ? (
              // Para imagens estáticas
              <img
                src={streamUrl}
                alt="Feed da câmera da estação"
                className="w-full h-full object-cover"
              />
            ) : (
              // Para vídeos (HLS, MJPEG, etc)
              <video
                ref={videoRef}
                autoPlay
                muted
                loop
                playsInline
                controls
                className="w-full h-full object-cover bg-black"
              />
            )
          ) : (
            <div className="flex flex-col items-center justify-center text-muted-foreground gap-2">
              <VideoOff className="h-12 w-12" />
              <span className="text-sm font-medium">Não conectado</span>
              <span className="text-xs">Configure a URL da câmera no .env</span>
            </div>
          )}
          
          {/* Status indicator */}
          <div className="absolute top-2 right-2">
            <div className={`flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium ${
              isConnected 
                ? "bg-green-500/20 text-green-500" 
                : "bg-muted text-muted-foreground"
            }`}>
              <div className={`h-2 w-2 rounded-full ${
                isConnected ? "bg-green-500 animate-pulse" : "bg-muted-foreground"
              }`} />
              {isConnected ? "AO VIVO" : "OFFLINE"}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
