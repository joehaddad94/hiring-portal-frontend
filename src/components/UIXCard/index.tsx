import React, {
  useState,
  useRef,
  useCallback,
  useEffect,
  useMemo,
  Dispatch,
  SetStateAction,
} from "react";
import {
  Typography,
  useTheme,
  Avatar,
  Stack,
  Theme,
} from "@mui/material";
import "./styles.scss";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PauseIcon from '@mui/icons-material/Pause';
import {
  interviewBooked,
  behancePressed,
  viewCVLog,
  hoveredOverLog
} from "../../logger/analyticsTracking";
import { hooks } from "../../api";
import { Bootcamp } from "../../types";
import { debounce } from "../../utils/helpers/debounce";

interface CustomTheme extends Theme {
  palette: Theme['palette'] & {
    uix: { main: string };
  };
}

interface TransformPosition {
  x: number;
  y: number;
}

interface UIXHiringCardProps {
  index: number;
  bootcamp: Bootcamp;
  name: string;
  coverImage: string;
  pdf: string;
  calendly: string;
  behance: string;
  setOpenOverlay: Dispatch<SetStateAction<number>>;
  openOverlay: number;
  avatarImage: string;
  setTransform: Dispatch<SetStateAction<TransformPosition>>;
  youtubeId: string;
  backImage: string;
}

const UIXHiringCard: React.FC<UIXHiringCardProps> = ({
  index,
  bootcamp,
  name,
  coverImage,
  pdf,
  calendly,
  behance,
  setOpenOverlay,
  openOverlay,
  avatarImage,
  setTransform,
  youtubeId,
  backImage
}) => {
  const theme = useTheme() as CustomTheme;
  const { data: user } = hooks.useCurrentUser();

  const videoRef = useRef<HTMLVideoElement>(null);
  const cardDetailsRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  const togglePlayPause = (): void => {
    if (videoRef.current?.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current?.pause();
      setIsPlaying(false);
    }
  };

  const handleMouseEnter = (): void => {
    videoRef.current?.play();
  };

  const handleMouseLeave = (): void => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    setIsPlaying(true);
  };

  const handleClick = (): void => {
    setOpenOverlay(index);
  };

  const handleBlur = (): void => {
    setOpenOverlay(-1);
  };

  useEffect(() => {
    openOverlay === index ? handleMouseEnter() : handleMouseLeave();
  }, [openOverlay]);

  const analyticsBasicParams = () => {
    return {
      user,
      graduateProfile: name,
      bootcamp,
    };
  };

  // Debounced hover log to prevent excessive analytics calls (1 second delay)
  const debouncedHoverLog = useMemo(
    () => debounce(() => hoveredOverLog({ ...analyticsBasicParams() }), 1000),
    [user, name, bootcamp]
  );

  useEffect(() => {
    if (openOverlay === index) {
      translateToCenter();
    }
  }, [openOverlay]);

  const translateToCenter = useCallback((): void => {
    const card = cardRef.current;
    if (!card) return;

    const cardRect = card.getBoundingClientRect();
    const cardCenterX = cardRect.left + cardRect.width / 2;
    const cardCenterY = cardRect.top + cardRect.height / 2;

    const translateX = window.innerWidth / 2 - cardCenterX - (cardRect.width * 0.05);
    const translateY = window.innerHeight / 2 - cardCenterY - (cardRect.height * 0.05);

    let addon = 10;
    if (window.innerWidth < 764) { addon = 20; }

    setTransform({
      x: translateX + addon,
      y: translateY,
    });
  }, [cardRef, setTransform]);

  return (
    <div
      onMouseLeave={() => {
        debouncedHoverLog();
      }}
      ref={cardRef}
      className={`card ${openOverlay === index && "open"}`}
    >
      <div className={`flip-card ${openOverlay === index && "open"}`}>
        <button
          className={`flip-card-inner hiring-card-main-container hiring-card-main-container-${bootcamp?.toLowerCase()}`}
          onClick={() => handleClick()}
        >
          <div
            className={`flip-card-front hiring-card-container hiring-card-container-${bootcamp.toLowerCase()}`}
          >
            <img
              src={coverImage}
              className={`hiring-card-image-container hiring-card-image-container-${bootcamp.toLowerCase()}`}
              alt={name}
            />
          </div>

          <div
            className={`flip-card-back hiring-card-information-main-container ${openOverlay === index && "open"
              }`}
          >
            <div className="hiring-card-information-container-uix">
              <img
                className='card-special-back'
                src={`https://drive.google.com/uc?id=${backImage}`}
                alt="Background"
              />

              <div className="hiring-card-video-container">
                <video
                  ref={videoRef}
                  className="hiring-card-video"
                  src={`https://drive.google.com/uc?export=download&id=${youtubeId}`}
                  loop
                  playsInline
                />
                <div className="hiring-card-video-play-button">
                  {isPlaying ? (
                    <PauseIcon
                      fontSize="large"
                      sx={{ color: 'white' }}
                      onClick={() => togglePlayPause()}
                    />
                  ) : (
                    <PlayArrowIcon
                      fontSize="large"
                      sx={{ color: 'white', fontSize: "50px" }}
                      onClick={() => togglePlayPause()}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </button>
      </div>
      <div
        ref={cardDetailsRef}
        onClick={(e) => e.stopPropagation()}
        className={`card-details card-details-top ${openOverlay === index && 'open'}`}
      >
        <Stack direction="row" alignItems="center" gap={2}>
          <div
            className="avatar-border"
            style={{ borderColor: theme.palette.uix.main }}
          >
            <Avatar
              src={avatarImage}
              alt={name}
              sx={{ width: 30, height: 30 }}
            />
          </div>
          <Typography variant={"h5"} fontSize={16} fontWeight={"900"}>
            {name}
          </Typography>
        </Stack>
      </div>
      <div
        ref={cardDetailsRef}
        onClick={(e) => e.stopPropagation()}
        className={`card-details card-details-bottom ${openOverlay === index && 'open'}`}
      >
        <Stack direction='row' sx={{ width: '100%' }} columnGap={2}>
          <div
            className="logout_outer logout_outer_special"
            onClick={() => {
              window.open(pdf, '_blank');
              viewCVLog({ ...analyticsBasicParams() });
            }}
          >
            <div className="logout_inner">View CV</div>
          </div>
          <div
            className="logout_outer logout_outer_special"
            onClick={() => {
              window.open(behance, '_blank');
              behancePressed({ ...analyticsBasicParams() });
            }}
          >
            <div className="logout_inner">View Behance</div>
          </div>
        </Stack>
        <div
          className="logout_outer logout_outer-green"
          onClick={() => {
            window.open(calendly, '_blank');
            interviewBooked({ ...analyticsBasicParams() });
          }}
        >
          <div className="logout_inner">Book Interview</div>
        </div>
      </div>
    </div>
  );
};

export default UIXHiringCard;
