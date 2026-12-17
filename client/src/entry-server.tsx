import { renderToString } from "react-dom/server";
import App from "./App";
import { areasMeta, serviceMeta } from "@/lib/service-pages";
import { SERVICES } from "@/lib/site";

export const render = (path: string) => renderToString(<App ssrPath={path} />);
export const pages = [...SERVICES.map((s) => serviceMeta(s.slug)), areasMeta()];
