import React, { useEffect, useState, useMemo, useRef, useCallback, ChangeEvent, SyntheticEvent } from "react";
import { styled, useTheme } from "@mui/styles";
import {
  Autocomplete,
  Checkbox,
  Grid,
  TextField,
  Typography,
  useMediaQuery,
  Stack,
  Theme,
} from "@mui/material";
import HiringCard from "../../components/HiringCard";

import bootcamps_languages from "../../utils/constants/languages";
import bootcamps_project_types from "../../utils/constants/projects-types";
import fsd_filters from "../../utils/constants/fsd_filters";
import "./styles.scss";
import { useLocation } from "react-router-dom";
import { hooks } from "../../api";
import Loader from "../../components/Loader";
import { portalAccessed, searchLog } from "../../logger/analyticsTracking";
import portalData from "./portal-data";
import CustomButton from "../../components/ui-components/CustomButton";
import "./border.scss";
import { sanitizeHtml } from "../../utils/helpers/sanitizeHtml";
import { Bootcamp, Student } from "../../types";
import { StudentFilters } from "../../types/api";

interface CustomTheme extends Theme {
  palette: Theme['palette'] & {
    fsd: { main: string };
    uix: { main: string };
  };
}

interface TransformPosition {
  x: number;
  y: number;
}

interface LookingForQuestion {
  question: string;
  link: Bootcamp;
}

interface Filters extends StudentFilters {
  bootcamp: Bootcamp;
}

export const CustomTextField = styled(TextField)({
  "& .MuiFilledInput-root": {
    borderRadius: "10px",
    background: "white",
  },
  "& .MuiFilledInput-underline:before": {
    borderBottom: "none !important",
  },
  "& .MuiFilledInput-underline:after": {
    borderBottom: "none !important",
  },
});

// Scroll lock using CSS - cleaner than manipulating window.onscroll
let scrollPosition = 0;

function disableScroll(): void {
  scrollPosition = window.scrollY;
  document.body.style.overflow = 'hidden';
  document.body.style.position = 'fixed';
  document.body.style.top = `-${scrollPosition}px`;
  document.body.style.width = '100%';
}

function enableScroll(): void {
  document.body.style.overflow = '';
  document.body.style.position = '';
  document.body.style.top = '';
  document.body.style.width = '';
  window.scrollTo(0, scrollPosition);
}

const HiringPortal: React.FC = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);

  const { data: user, isLoading: isLoadingUser } = hooks.useCurrentUser();

  // common filters
  const [languages, setLanguages] = useState<string[]>([]);
  const [projectTypes, setProjectTypes] = useState<string[]>([]);
  const [favoritesOnly, setFavoritesOnly] = useState<boolean>(false);

  const [bootcamp, setBootcamp] = useState<Bootcamp>((queryParams.get("bootcamp") as Bootcamp) || "FSE");
  const prevBootcampRef = useRef<Bootcamp>(bootcamp);

  // fsd filters
  const [databaseTechnologies, setDatabaseTech] = useState<string[]>([]);
  const [cloudPlatforms, setCloudPlatforms] = useState<string[]>([]);
  const [dataVisualizationTools, setDataVisualization] = useState<string[]>([]);

  const [filters, setFilters] = useState<Filters>({ bootcamp: bootcamp || "FSE" });

  const {
    data: students,
    isLoading: isLoadingStudents,
  } = hooks.useStudents(filters);
  
  // Filter and sort students client-side (backend doesn't filter by bootcamp)
  const studentsData = useMemo((): Student[] => {
    if (!students || !Array.isArray(students)) {
      return [];
    }
    
    // Filter by bootcamp on the frontend
    // FSE includes both FSE and FSW students
    const filteredByBootcamp = students.filter(student => {
      if (bootcamp === "FSE") {
        return student.bootcamp === "FSE" || student.bootcamp === "FSW";
      }
      return student.bootcamp === bootcamp;
    });
    
    // Sort by priority, then alphabetically by name
    const sorted = filteredByBootcamp.reduce<Record<number, Student[]>>((updated, current) => {
      const priority = current.priority;
      updated[priority] = [...(updated[priority] || []), current];
      return updated;
    }, {});

    const grouped = Object.values(sorted);
    return grouped.flatMap((group) =>
      group.sort((a, b) => a.name.localeCompare(b.name))
    );
  }, [students, bootcamp]);

  // uix animations
  const [openOverlay, setOpenOverlay] = useState<number>(-1);
  const [transform, setTransform] = useState<TransformPosition>({ x: 0, y: 0 });
  const theme = useTheme() as CustomTheme;
  const { palette } = theme;

  const isSmall = useMediaQuery(theme.breakpoints.down("md"));
  const isSM = useMediaQuery(theme.breakpoints.down("sm"));

  const bootcampColor = useMemo((): string => {
    switch (bootcamp) {
      case "FSE":
        return palette.primary.main;
      case "FSD":
        return palette.fsd.main;
      case "UIX":
        return palette.uix.main;
      default:
        return palette.primary.main;
    }
  }, [location, bootcamp, palette]);

  const getLookingForQuestions = (bootcamp: Bootcamp): LookingForQuestion[] => {
    const lookingForQuestions: LookingForQuestion[] = [];

    if (bootcamp !== "FSE") {
      lookingForQuestions.push({
        question: `<span>Are you looking for a <span style="color:${palette.primary.main}">Software Engineer? </span></span>`,
        link: "FSE",
      });
    }
    if (bootcamp !== "FSD") {
      lookingForQuestions.push({
        question: `<span>Are you looking for a <span style="color:${palette.fsd.main}">Data Engineer? </span></span>`,
        link: "FSD",
      });
    }
    if (bootcamp !== "UIX") {
      lookingForQuestions.push({
        question: `<span>Are you looking for a <span style="color:${palette.uix.main}">UIX Designer? </span></span>`,
        link: "UIX",
      });
    }

    return lookingForQuestions;
  };

  useEffect(() => {
    openOverlay === -1 ? enableScroll() : disableScroll();
  }, [openOverlay]);

  const reset = useCallback((newBootcamp: Bootcamp): void => {
    setLanguages([]);
    setProjectTypes([]);
    setFavoritesOnly(false);
    // reset fsd filters
    setDatabaseTech([]);
    setCloudPlatforms([]);
    setDataVisualization([]);
    setFilters({
      favorite: false,
      bootcamp: newBootcamp,
    });
  }, []);

  // Memoized event handlers to prevent unnecessary re-renders
  const handleProjectTypesChange = useCallback((e: SyntheticEvent, newValue: string[]) => {
    setProjectTypes(newValue);
  }, []);

  const handleLanguagesChange = useCallback((e: SyntheticEvent, newValue: string[]) => {
    setLanguages(newValue);
  }, []);

  const handleDataVisualizationChange = useCallback((e: SyntheticEvent, newValue: string[]) => {
    setDataVisualization(newValue);
  }, []);

  const handleDatabaseTechChange = useCallback((e: SyntheticEvent, newValue: string[]) => {
    setDatabaseTech(newValue);
  }, []);

  const handleFavoritesChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setFavoritesOnly(event.target.checked);
  }, []);

  const handleCloseOverlay = useCallback(() => {
    setOpenOverlay(-1);
    setTransform({ x: 0, y: 0 });
  }, []);

  // Handle bootcamp changes from URL
  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const newBootcamp = (queryParams.get("bootcamp") as Bootcamp) || "FSE";
    
    // Only update if bootcamp actually changed (use ref to avoid dependency issues)
    if (newBootcamp !== prevBootcampRef.current) {
      prevBootcampRef.current = newBootcamp;
      setBootcamp(newBootcamp);
      reset(newBootcamp);
      searchLog({ user, bootcamp: newBootcamp });
    }
  }, [location.search]);

  useEffect(() => {
    portalAccessed({ user });
  }, [user]);

  return (
    <div className={"hiring-portal-wrapper"}>
      <div className={"hiring-portal-container"}>
        <div
          className={`hiring-portal-filters-container ${bootcamp?.toLowerCase()}-container`}
          style={{ width: "100%" }}
        >
          <div className="filters-content">
            <Stack
              flexDirection="row"
              alignItems="center"
              justifyContent="space-between"
            >
              <Stack flexDirection="row">
                <Typography
                  sx={{ transition: ".4s ease-out" }}
                  variant="h1"
                  fontWeight={900}
                  fontSize={isSmall ? (isSM ? 12 : 16) : 24}
                  color={bootcampColor}
                >
                  &gt;
                </Typography>
                <Typography
                  sx={{ transition: ".4s ease-out" }}
                  ml={2}
                  variant="h1"
                  fontWeight={900}
                  fontSize={isSmall ? (isSM ? 12 : 16) : 24}
                  color={bootcampColor}
                >
                  {portalData[bootcamp]?.title}
                </Typography>
                <Typography
                  ml={isSmall ? 1 : 2}
                  variant="h1"
                  fontWeight={900}
                  fontSize={isSmall ? (isSM ? 12 : 16) : 24}
                  color="white"
                >
                  Hiring Portal
                </Typography>
              </Stack>
              <Stack flexDirection="row" alignItems="center" gap={1}>
                <div className="se-dot se-dot-white" />
                <div className="se-dot se-dot-grey" />
                <div className={`se-dot se-dot-${bootcamp?.toLowerCase()}`} />
              </Stack>
            </Stack>
            <Typography
              mb={bootcamp === "UIX" ? 2 : 5}
              mt={2}
              variant="h5"
              fontWeight={800}
              fontSize={isSmall ? (isSM ? 10 : 13) : 18}
              color="#888888"
            >
              <span style={{ marginRight: "7px" }}>//</span>{" "}
              {portalData[bootcamp]?.below_title}
            </Typography>
            <div className="filters-wrapper">
              <Stack
                my={2}
                flexDirection="row"
                alignItems="center"
                justifyContent="space-between"
              >
                <Typography
                  fontWeight={800}
                  textTransform="uppercase"
                  fontSize={isSM ? 11 : 17}
                  variant="h6"
                  color="#A5A6A9"
                >
                  Filter By
                </Typography>
                <Typography
                  onClick={() => reset(bootcamp)}
                  fontWeight={800}
                  fontSize={isSM ? 11 : 14}
                  variant="h6"
                  color="#A5A6A9"
                  sx={{ cursor: "pointer" }}
                >
                  reset all
                </Typography>
              </Stack>
              <div
                className={`filter-by-container ${
                  bootcamp === "UIX" ? "column" : ""
                }`}
              >
                <>
                  <div
                    style={{
                      width: !isSmall ? "50%" : "100%",
                      flexBasis: !isSmall ? "50%" : "100%",
                    }}
                  >
                    <Autocomplete
                      multiple
                      size="small"
                      value={projectTypes}
                      onChange={handleProjectTypesChange}
                      options={bootcamps_project_types[bootcamp]}
                      filterSelectedOptions
                      sx={{
                        fontSize: isSM ? 11 : 16,
                        zIndex: "10000000000",
                      }}
                      renderInput={(params) => (
                        <CustomTextField
                          {...params}
                          id={"languages"}
                          variant={"filled"}
                          label="Project Type"
                        />
                      )}
                    />
                  </div>
                  {bootcamp !== "UIX" && (
                    <div
                      style={{
                        width: !isSmall ? "50%" : "100%",
                        flexBasis: !isSmall ? "50%" : "100%",
                        padding: !isSmall ? "0 0 0 10px" : "5px 0",
                        marginTop: !isSmall ? 0 : 20,
                      }}
                    >
                      <Autocomplete
                        multiple
                        size="small"
                        value={languages}
                        onChange={handleLanguagesChange}
                        options={bootcamps_languages[bootcamp]}
                        filterSelectedOptions
                        sx={{
                          fontSize: isSM ? 11 : 16,
                          zIndex: "10000000000",
                        }}
                        renderInput={(params) => (
                          <CustomTextField
                            {...params}
                            id={"languages"}
                            variant={"filled"}
                            label={
                              bootcamp === "FSD"
                                ? "Languages"
                                : "Technologies Used"
                            }
                          />
                        )}
                      />
                    </div>
                  )}
                </>
                {bootcamp === "FSD" && (
                  <>
                    <div
                      style={{
                        width: !isSmall ? "50%" : "100%",
                        flexBasis: !isSmall ? "50%" : "100%",
                        marginTop: "20px",
                      }}
                    >
                      <Autocomplete
                        multiple
                        size="small"
                        value={dataVisualizationTools}
                        onChange={handleDataVisualizationChange}
                        options={fsd_filters["Data Visualization"]}
                        filterSelectedOptions
                        sx={{
                          fontSize: isSM ? 11 : 16,
                          zIndex: "10000000000",
                        }}
                        renderInput={(params) => (
                          <CustomTextField
                            {...params}
                            id={"Data_Visualization "}
                            variant={"filled"}
                            label="Data Visualization"
                          />
                        )}
                      />
                    </div>
                    <div
                      style={{
                        width: !isSmall ? "50%" : "100%",
                        flexBasis: !isSmall ? "50%" : "100%",
                        flex: 1,
                        marginTop: "20px",
                        padding: !isSmall ? "0 0 0 10px" : "5px 0",
                      }}
                    >
                      <Autocomplete
                        multiple
                        size="small"
                        value={databaseTechnologies}
                        onChange={handleDatabaseTechChange}
                        options={fsd_filters["Database Technologies"]}
                        filterSelectedOptions
                        sx={{
                          fontSize: isSM ? 11 : 16,
                          zIndex: "10000000000",
                        }}
                        renderInput={(params) => (
                          <CustomTextField
                            {...params}
                            id={"Database_Technologies"}
                            variant={"filled"}
                            label="Database Technologies"
                          />
                        )}
                      />
                    </div>
                  </>
                )}
                <div
                  style={{
                    width: !isSmall ? "50%" : "100%",
                    flexBasis: !isSmall ? "50%" : "100%",
                    padding: "5px 0",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      marginTop: "10px",
                      alignItems: "center",
                    }}
                  >
                    <Checkbox
                      sx={{ color: "white" }}
                      color="secondary"
                      size="small"
                      checked={favoritesOnly}
                      onChange={handleFavoritesChange}
                      inputProps={{ "aria-label": "controlled" }}
                    />
                    <Typography
                      my={1}
                      mr={isSM ? 1 : 2}
                      variant={"h5"}
                      fontSize={isSM ? 11 : 16}
                    >
                      Only Favorites
                    </Typography>
                  </div>
                </div>
              </div>
              <Stack mt={2} mb={1} flexDirection="row" justifyContent="center">
                <CustomButton
                  className={`${bootcamp?.toLowerCase()}-button`}
                  sx={{
                    height: isSM ? "35px" : "40px",
                    color: "black",
                    minWidth: isSM ? "150px" : "220px",
                    fontSize: isSM ? "12px" : "16px",
                  }}
                  onClick={() => {
                    setFilters({
                      languages,
                      projectTypes,
                      favorite: favoritesOnly,
                      bootcamp,
                      databaseTechnologies: databaseTechnologies?.map(
                        (item) => item
                      ),
                      cloudPlatforms,
                      dataVisualizationTools,
                    });
                    searchLog({
                      user,
                      languages,
                      projectTypes,
                      favorite: favoritesOnly,
                      bootcamp,
                      databaseTechnologies: databaseTechnologies?.map(
                        (item) => item
                      ),
                      cloudPlatforms,
                      dataVisualizationTools,
                    });
                    // React Query auto-refetches when filters change via queryKey
                  }}
                >
                  Show Results
                </CustomButton>
              </Stack>
            </div>
            <Grid item xs={12} my={1} mt={4}>
              <Typography
                sx={{ fontWeight: "400" }}
                variant={"h6"}
                fontSize={isSmall ? (isSM ? 10 : 13) : 15}
              >
                {getLookingForQuestions(bootcamp).map((item, index) => {
                  return (
                    <div key={index}>
                      <span
                        dangerouslySetInnerHTML={{ __html: sanitizeHtml(item.question) }}
                      />
                      <a
                        href={`/?bootcamp=${item?.link}`}
                        style={{ color: `unset` }}
                      >
                        Click here
                      </a>
                    </div>
                  );
                })}
              </Typography>
              <div className="spacer"></div>
              <Typography
                sx={{ fontWeight: "400" }}
                variant={"h6"}
                fontSize={isSmall ? (isSM ? 10 : 13) : 15}
              >
                Can't find what you're looking for? Some students might have
                in-depth knowledge in specific technologies and didn't use them
                in the final project. Please reach out to{" "}
                <a href="mailto: hire@sefactory.io" style={{ color: `unset` }}>
                  hire@sefactory.io
                </a>
                .
              </Typography>
            </Grid>
          </div>
        </div>
        <div
          onClick={handleCloseOverlay}
          className={`card-overlay ${openOverlay !== -1 && "open"}`}
        />

        <Grid container spacing={isSM ? 0 : isSmall ? 2 : 5} my={3}>
          {isLoadingUser || isLoadingStudents ? (
            <Loader SELogo />
          ) : (
            <>
              {studentsData.length > 0 ? (
                studentsData.map((props, index) => (
                  <Grid
                    sx={{
                      transition: ".3s ease-out",
                      position: "relative",
                      zIndex: openOverlay === index ? 100 : 0,
                      transform:
                        openOverlay === index
                          ? `translate(${transform.x}px, ${transform.y}px)`
                          : "translate(0px,0px)",
                    }}
                    key={`card-${props.id}`}
                    item
                    xs={12}
                    sm={6}
                    md={6}
                    lg={4}
                    mt={2}
                  >
                    <HiringCard key={props.id} {...props} bootcamp={bootcamp} />
                  </Grid>
                ))
              ) : (
                <Grid item xs={12} my={2}>
                  <Typography
                    variant={"h5"}
                    fontSize={isSmall ? (isSM ? 14 : 16) : 18}
                  >
                    Can't find what you're looking for? Some students might have
                    in-depth knowledge in specific technologies and didn't use
                    them in the final project.
                    <span style={{ fontWeight: "700" }}>
                      {" "}
                      Please reach out to{" "}
                      <a
                        href="mailto: hire@sefactory.io"
                        style={{ color: `unset` }}
                      >
                        hire@sefactory.io
                      </a>
                    </span>
                  </Typography>
                </Grid>
              )}
            </>
          )}
        </Grid>
      </div>
    </div>
  );
};

export default HiringPortal;
