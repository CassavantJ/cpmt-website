import { LuWrench, LuCpu, LuShieldCheck, LuPackage, LuHeadset, LuGraduationCap } from "react-icons/lu";

const iconMap = {
  "field-service": LuWrench,
  "preventive-maintenance": LuShieldCheck,
  "parts": LuPackage,
  "technical-support": LuHeadset,
  "engineering": LuCpu,
  "training": LuGraduationCap,
};

const ServiceIcon = ({ slug, size = 20 }) => {
  const Icon = iconMap[slug] || LuWrench;
  return <Icon size={size} />;
};

export default ServiceIcon;
