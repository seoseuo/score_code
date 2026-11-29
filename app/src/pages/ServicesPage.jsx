import { useSyncExternalStore } from "react";
import DesktopServicesPage from "./DesktopServicesPage";
import MobileServicesPage from "./MobileServicesPage";

const mobileQuery = "(max-width: 800px)";
const getMobileSnapshot = () => window.matchMedia(mobileQuery).matches;
const getServerSnapshot = () => false;
function subscribe(callback) {
  const media = window.matchMedia(mobileQuery);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

export default function ServicesPage(props) {
  const mobile = useSyncExternalStore(subscribe, getMobileSnapshot, getServerSnapshot);
  return mobile ? <MobileServicesPage {...props} /> : <DesktopServicesPage {...props} />;
}
