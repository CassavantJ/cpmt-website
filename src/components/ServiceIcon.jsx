import { LuWrench, LuShieldCheck, LuPackage, LuHeadset } from "react-icons/lu";

const iconMap = {
  "field-service": LuWrench,
  "preventive-maintenance": LuShieldCheck,
  "parts": LuPackage,
  "technical-support": LuHeadset,
};

const ServiceIcon = ({ slug, size = 20 }) => {
  const Icon = iconMap[slug] || LuWrench;
  return <Icon size={size} />;
};

export default ServiceIcon;
