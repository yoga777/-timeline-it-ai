import type { Metadata, Viewport } from "next"; import "./globals.css";
const SITE=(process.env.NEXT_PUBLIC_SITE_URL||"https://timeline.yogalab.my.id").replace(/\/$/,"");
const DESC="Timeline update teknologi informasi dan AI: rilis model AI (GPT, Claude, Gemini, Llama, DeepSeek), tools & agen AI, framework developer, chip, cloud, security, dan gadget — dikurasi, berbahasa Indonesia, dengan sumber resmi.";
export const viewport: Viewport = { themeColor:[{media:"(prefers-color-scheme: dark)",color:"#0B1220"},{media:"(prefers-color-scheme: light)",color:"#2563EB"}], width:"device-width", initialScale:1 };
export const metadata: Metadata = {
  metadataBase:new URL(SITE),
  title:{default:"TimelineIT — Timeline Update IT & AI Terbaru", template:"%s — TimelineIT"},
  description:DESC,
  keywords:["timeline AI","sejarah AI","update IT","rilis model AI","GPT-6","Claude","Gemini","DeepSeek","berita teknologi Indonesia","rilis framework","update developer"],
  applicationName:"TimelineIT",
  authors:[{name:"TimelineIT", url:SITE}],
  creator:"TimelineIT", publisher:"TimelineIT", category:"technology",
  alternates:{canonical:"/"},
  manifest:"/site.webmanifest",
  icons:{ icon:[{url:"/favicon.svg", type:"image/svg+xml"}], shortcut:"/favicon.svg", apple:"/apple-icon" },
  openGraph:{title:"TimelineIT — Timeline Update IT & AI", description:DESC, url:SITE, siteName:"TimelineIT", locale:"id_ID", type:"website"},
  twitter:{card:"summary_large_image", title:"TimelineIT — Timeline Update IT & AI", description:DESC},
  robots:{index:true, follow:true, googleBot:{index:true, follow:true, "max-image-preview":"large", "max-snippet":-1}},
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? {google:process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION} : undefined,
  formatDetection:{telephone:false},
};
const JSONLD={ "@context":"https://schema.org", "@graph":[
  {"@type":"WebSite","@id":SITE+"/#website", url:SITE+"/", name:"TimelineIT", alternateName:"Timeline IT & AI", description:DESC, inLanguage:"id-ID", publisher:{"@id":SITE+"/#org"}},
  {"@type":"Organization","@id":SITE+"/#org", name:"TimelineIT", url:SITE+"/", logo:SITE+"/logo.svg"},
  {"@type":"CollectionPage","@id":SITE+"/#webpage", url:SITE+"/", name:"TimelineIT — Timeline Update IT & AI Terbaru", isPartOf:{"@id":SITE+"/#website"}, inLanguage:"id-ID", description:DESC},
]};
export default function RootLayout({children}:{children:React.ReactNode}){ return (<html lang="id" data-theme="dark"><body><script dangerouslySetInnerHTML={{__html:`try{document.documentElement.dataset.theme=localStorage.getItem('timeline-theme')||'dark'}catch(e){}`}} /><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(JSONLD)}} />{children}</body></html>); }
