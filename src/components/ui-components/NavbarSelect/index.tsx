import React, { useState, useCallback, useMemo } from "react";
import MenuItem from "@mui/material/MenuItem";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import "./styles.scss";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { useTheme, Theme } from "@mui/material/styles";
import { useLocation, useNavigate, Location, NavigateFunction } from "react-router-dom";
import { Bootcamp } from "../../../types";

interface CustomTheme extends Theme {
  palette: Theme['palette'] & {
    fsd: { main: string };
    uix: { main: string };
  };
}

const getBootcamp = (
  queryParams: URLSearchParams,
  navigate: NavigateFunction,
  location: Location
): Bootcamp => {
  const bootcamp = queryParams.get("bootcamp");
  if (!bootcamp || !["FSE", "UIX", "FSD"].includes(bootcamp)) {
    queryParams.set("bootcamp", "FSE");
    navigate({
      pathname: location.pathname,
      search: `?${queryParams.toString()}`,
    });
    return "FSE";
  }
  return bootcamp as Bootcamp;
};

const BootcampSelect: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const queryParams = new URLSearchParams(location.search);

  const [bootcamp, setBootcamp] = useState<Bootcamp>(
    getBootcamp(queryParams, navigate, location)
  );
  const [open, setOpen] = useState<boolean>(false);
  const theme = useTheme() as CustomTheme;

  const handleChange = (event: SelectChangeEvent<Bootcamp>): void => {
    const value = event.target.value as Bootcamp;
    setBootcamp(value);
    queryParams.set("bootcamp", value);
    navigate({
      pathname: location.pathname,
      search: `?${queryParams.toString()}`,
    });
  };

  const toggleOpen = useCallback((): void => {
    setOpen(!open);
  }, [open]);

  const bootcampColor = useMemo((): string => {
    const { palette } = theme;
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
  }, [bootcamp, theme]);

  return (
    <div className="bootcamp-select">
      <Select<Bootcamp>
        open={open}
        onClose={() => setOpen(false)}
        onOpen={() => setOpen(true)}
        value={bootcamp}
        onChange={handleChange}
        displayEmpty
        inputProps={{ "aria-label": "select bootcamp" }}
        size="small"
        sx={{ color: bootcampColor, fontWeight: "bold", fontSize: "12px" }}
        IconComponent={() => (
          <ArrowDropDownIcon
            onClick={() => toggleOpen()}
            sx={{ cursor: "pointer" }}
            color="secondary"
          />
        )}
      >
        <MenuItem sx={{ fontSize: "12px" }} value="FSE">
          Software Engineer (FSE)
        </MenuItem>
        <MenuItem sx={{ fontSize: "12px" }} value="FSD">
          Full-Stack Data (FSD)
        </MenuItem>
        <MenuItem sx={{ fontSize: "12px" }} value="UIX">
          UI/UX (UIX)
        </MenuItem>
      </Select>
    </div>
  );
};

export default BootcampSelect;
