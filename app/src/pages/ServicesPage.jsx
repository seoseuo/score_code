import { useMobileViewport } from "../hooks/useMobileViewport";
import DesktopServicesPage from "./DesktopServicesPage";
import MobileServicesPage from "./MobileServicesPage";

export default function ServicesPage(props) {
  return useMobileViewport() ? (
    <MobileServicesPage {...props} />
  ) : (
    <DesktopServicesPage {...props} />
  );
}
