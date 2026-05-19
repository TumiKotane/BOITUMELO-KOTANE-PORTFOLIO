import { IconType } from "react-icons";
import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiC,
  SiPhp,
  SiReact,
  SiVuedotjs,
  SiNodedotjs,
  SiExpress,
  SiNextdotjs,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiRedis,
  SiDocker,
  SiGithub,
  SiPostman,
  SiFigma,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
import { BsDatabase } from "react-icons/bs";

/**
 * Maps icon identifier strings (from Skill.icon) to react-icons components.
 */
export const iconMap: Record<string, IconType> = {
  javascript: SiJavascript,
  typescript: SiTypescript,
  python: SiPython,
  c: SiC,
  php: SiPhp,
  sql: BsDatabase,
  react: SiReact,
  "react-native": SiReact,
  vuejs: SiVuedotjs,
  nodejs: SiNodedotjs,
  express: SiExpress,
  nextjs: SiNextdotjs,
  mysql: SiMysql,
  postgresql: SiPostgresql,
  mongodb: SiMongodb,
  redis: SiRedis,
  aws: FaAws,
  docker: SiDocker,
  github: SiGithub,
  vscode: VscVscode,
  postman: SiPostman,
  figma: SiFigma,
};
