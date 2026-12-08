export default function sitemap(){
 const base="https://snehageorge.in";
 return ["","/about","/services","/work","/contact"].map(path=>({url:`${base}${path}`,lastModified:new Date(),changeFrequency:"monthly",priority:path===""?1:0.8}));
}
