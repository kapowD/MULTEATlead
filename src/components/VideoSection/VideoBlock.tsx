import { Dialog, DialogContent, DialogTitle, IconButton } from "@mui/material"
import { Play, X } from "lucide-react"
import { useState } from "react"

import styles from "./styles.module.scss"
import { VideoBlockProps } from "./types"

const VideoBlock = ({ videoUrl, title, description, thumbnail, showTitle = true }: VideoBlockProps) => {
    const [playing, setPlaying] = useState(false)

    return (
        <article className={styles.videoBlock}>
            <div className={styles.videoContainer}>
                <button className={styles.preview} type="button" onClick={() => setPlaying(true)} aria-label={`Воспроизвести: ${title}`}>
                    <img src={thumbnail} alt="" loading="lazy" />
                    <span className={styles.playIcon}><Play size={24} fill="currentColor" aria-hidden="true" /></span>
                </button>
            </div>
            {showTitle && <div className={styles.content}>
                <div>
                    <h2 className={styles.blockTitle}>{title}</h2>
                    {description && <p className={styles.description}>{description}</p>}

                </div>
            </div>}
            <Dialog open={playing} onClose={() => setPlaying(false)} aria-labelledby={`video-${videoUrl.split("/").pop()}`} maxWidth={false} classes={{ paper: styles.dialog }}>
                <DialogTitle id={`video-${videoUrl.split("/").pop()}`} className={styles.dialogHeader}>
                    <span>{title}</span>
                    <IconButton onClick={() => setPlaying(false)} aria-label="Закрыть видео" className={styles.closeButton} size="small"><X size={24} /></IconButton>
                </DialogTitle>
                <DialogContent className={styles.dialogContent}>
                    {playing && <div className={styles.player}>
                        <iframe
                            src={`${videoUrl}?autoplay=1`}
                            title={title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                        />
                    </div>}
                </DialogContent>
            </Dialog>
        </article>
    )
}

export default VideoBlock
